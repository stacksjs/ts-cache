import type { Buffer } from 'node:buffer'
import type { Key, Stats } from '../types'
import type { CacheDriver, RedisDriverOptions } from './types'
// Use Bun's native Redis client (available in Bun v1.2.9+)
import { RedisClient } from 'bun'

import process from 'node:process'

/** The options that say which server to reach, short of a whole URL. */
type ConnectionOptions = Pick<RedisDriverOptions, 'url' | 'host' | 'port' | 'username' | 'password' | 'database' | 'tls'>

/**
 * The URL a driver connects to.
 *
 * An explicit `url` wins. Otherwise any of `host`, `port`, `username`,
 * `password`, `database` or `tls` builds one, and only when none is given does
 * `REDIS_URL`, then localhost, apply. `url` used to default to `REDIS_URL` or
 * localhost before the other options were looked at, so they were never read
 * and a driver given a host still went to localhost:6379 (#3093).
 *
 * An empty string or a `false` is not a setting: config files spell "unset"
 * that way, and it should leave `REDIS_URL` in charge.
 */
export function redisConnectionUrl(options: ConnectionOptions, env: Record<string, string | undefined> = process.env): string {
  if (options.url)
    return options.url

  const given = (value: unknown): boolean => value !== undefined && value !== '' && value !== false
  const { host, port, username, password, database, tls } = options
  if (![host, port, username, password, database, tls].some(given))
    return env.REDIS_URL || 'redis://localhost:6379'

  const protocol = tls ? 'rediss' : 'redis'
  const user = username ? encodeURIComponent(username) : ''
  const secret = password ? `:${encodeURIComponent(password)}` : ''
  const auth = user || secret ? `${user}${secret}@` : ''
  const name = host || 'localhost'
  const hostname = name.includes(':') && !name.startsWith('[') ? `[${name}]` : name
  return `${protocol}://${auth}${hostname}:${port ?? 6379}/${database ?? 0}`
}

/**
 * Redis cache driver implementation using Bun's native Redis client
 */
export class RedisDriver implements CacheDriver {
  private client: typeof RedisClient.prototype
  private closing = false
  private options: Required<Omit<RedisDriverOptions, 'compressor' | 'username' | 'password'>> & {
    compressor?: RedisDriverOptions['compressor']
    username?: string
    password?: string
  }

  private stats: Stats = {
    hits: 0,
    misses: 0,
    keys: 0,
    ksize: 0,
    vsize: 0,
  }

  constructor(options: RedisDriverOptions = {}) {
    this.options = {
      stdTTL: options.stdTTL ?? 0,
      prefix: options.prefix ?? '',
      serializer: options.serializer ?? {
        serialize: (v: any) => JSON.stringify(v),
        deserialize: (v: string | Buffer) => JSON.parse(typeof v === 'string' ? v : v.toString()),
      },
      url: redisConnectionUrl(options),
      host: options.host ?? 'localhost',
      port: options.port ?? 6379,
      username: options.username,
      password: options.password,
      database: options.database ?? 0,
      connectionTimeout: options.connectionTimeout ?? 10000,
      autoReconnect: options.autoReconnect ?? true,
      maxRetries: options.maxRetries ?? 10,
      tls: options.tls ?? false,
      compressor: options.compressor,
      enableCompression: options.enableCompression ?? false,
    }

    // Initialize connection
    this.client = this.createClient()
  }

  /**
   * Create Redis client instance
   */
  private createClient(): typeof RedisClient.prototype {
    const client = new RedisClient(this.options.url, {
      connectionTimeout: this.options.connectionTimeout,
      autoReconnect: this.options.autoReconnect,
      maxRetries: this.options.maxRetries,
      tls: this.options.tls,
    })

    // Set up event handlers
    client.onconnect = () => {
      // Connection established
    }

    client.onclose = (error: Error | undefined) => {
      if (error && !this.closing) {
        console.error('Redis connection closed:', error)
      }
    }

    return client
  }

  /**
   * Get full key with prefix
   */
  private getFullKey(key: Key): string {
    return this.options.prefix ? `${this.options.prefix}:${key}` : key.toString()
  }

  /**
   * Strip prefix from key
   */
  private stripPrefix(fullKey: string): string {
    if (this.options.prefix && fullKey.startsWith(`${this.options.prefix}:`)) {
      return fullKey.slice(this.options.prefix.length + 1)
    }
    return fullKey
  }

  /**
   * Get a value from the cache
   */
  async get<T>(key: Key): Promise<T | undefined> {
    try {
      const fullKey = this.getFullKey(key)
      const value = await this.client.get(fullKey)

      if (value === null) {
        this.stats.misses++
        return undefined
      }

      this.stats.hits++
      return this.options.serializer.deserialize(value) as T
    }
    catch (error) {
      console.error('Redis get error:', error)
      return undefined
    }
  }

  /**
   * Get multiple values from the cache
   */
  async mget<T>(keys: Key[]): Promise<Record<string, T>> {
    try {
      const fullKeys = keys.map(k => this.getFullKey(k))
      const values = await this.client.mget(...fullKeys)

      const result: Record<string, T> = {}
      for (let i = 0; i < keys.length; i++) {
        const value = values[i]
        if (value !== null) {
          this.stats.hits++
          result[keys[i].toString()] = this.options.serializer.deserialize(value) as T
        }
        else {
          this.stats.misses++
        }
      }

      return result
    }
    catch (error) {
      console.error('Redis mget error:', error)
      return {}
    }
  }

  /**
   * Set a value in the cache
   */
  async set<T>(key: Key, value: T, ttl?: number): Promise<boolean> {
    try {
      const fullKey = this.getFullKey(key)
      const serialized = this.encode(value)
      const ttlValue = ttl ?? this.options.stdTTL

      if (ttlValue > 0) {
        await this.client.set(fullKey, serialized, 'EX', ttlValue)
      }
      else {
        await this.client.set(fullKey, serialized)
      }

      return true
    }
    catch (error) {
      console.error('Redis set error:', error)
      return false
    }
  }

  /**
   * Set multiple values in the cache
   */
  async mset<T>(entries: Array<{ key: Key, value: T, ttl?: number }>): Promise<boolean> {
    try {
      // For entries with TTL, we need to use pipeline
      const pipeline: Array<Promise<any>> = []

      for (const { key, value, ttl } of entries) {
        pipeline.push(this.set(key, value, ttl))
      }

      await Promise.all(pipeline)
      return true
    }
    catch (error) {
      console.error('Redis mset error:', error)
      return false
    }
  }

  /**
   * Delete one or more keys from the cache
   */
  async del(keys: Key | Key[]): Promise<number> {
    try {
      const keysArray = Array.isArray(keys) ? keys : [keys]
      const fullKeys = keysArray.map(k => this.getFullKey(k))

      const result = await this.client.del(...fullKeys)
      return result
    }
    catch (error) {
      console.error('Redis del error:', error)
      return 0
    }
  }

  /**
   * Check if a key exists in the cache
   */
  async has(key: Key): Promise<boolean> {
    try {
      const fullKey = this.getFullKey(key)
      const exists = await this.client.exists(fullKey)
      // @ts-expect-error - exists returns number but types may be incomplete
      return exists === 1 || exists === true
    }
    catch (error) {
      console.error('Redis has error:', error)
      return false
    }
  }

  /**
   * Every key matching `pattern`, which is already prefixed, walked with SCAN.
   *
   * KEYS answers in one command that walks the whole keyspace, and the server
   * serves no other client meanwhile: 76 ms at 1M keys, whatever the pattern
   * matched (#3094). SCAN makes the same walk in short steps. It may return a
   * key twice, hence the Set.
   */
  private async scan(pattern: string): Promise<string[]> {
    const found = new Set<string>()
    let cursor = '0'
    do {
      const [next, batch] = await this.client.send('SCAN', [cursor, 'MATCH', pattern, 'COUNT', '1000']) as [string, string[]]
      for (const key of batch) found.add(key)
      cursor = String(next)
    } while (cursor !== '0')
    return [...found]
  }

  /**
   * Get all keys in the cache
   */
  async keys(pattern?: string): Promise<string[]> {
    try {
      const searchPattern = pattern
        ? this.getFullKey(pattern)
        : this.getFullKey('*')

      const keys = await this.scan(searchPattern)
      return keys.map((k: string) => this.stripPrefix(k))
    }
    catch (error) {
      console.error('Redis keys error:', error)
      return []
    }
  }

  /**
   * Get the TTL of a key in milliseconds
   */
  async getTtl(key: Key): Promise<number | undefined> {
    try {
      const fullKey = this.getFullKey(key)
      const ttl = await this.client.ttl(fullKey)

      if (ttl === -2) {
        // Key doesn't exist
        return undefined
      }
      if (ttl === -1) {
        // Key has no expiry
        return 0
      }

      // Convert seconds to milliseconds
      return Date.now() + (ttl * 1000)
    }
    catch (error) {
      console.error('Redis getTtl error:', error)
      return undefined
    }
  }

  /**
   * Set/update the TTL of a key
   */
  async ttl(key: Key, ttl: number): Promise<boolean> {
    try {
      const fullKey = this.getFullKey(key)
      const result = await this.client.expire(fullKey, ttl)
      return result === 1
    }
    catch (error) {
      console.error('Redis ttl error:', error)
      return false
    }
  }

  /**
   * Clear all keys in the cache
   */
  async flush(): Promise<void> {
    try {
      if (this.options.prefix) {
        // Delete only keys with the prefix, a batch at a time rather than in
        // one DEL that holds the server for all of them.
        const keys = await this.keys('*')
        for (let i = 0; i < keys.length; i += 1000)
          await this.del(keys.slice(i, i + 1000))
      }
      else {
        // Flush the entire database
        // @ts-expect-error - flushdb exists but types are incomplete
        await this.client.send('FLUSHDB')
      }

      this.stats = {
        hits: 0,
        misses: 0,
        keys: 0,
        ksize: 0,
        vsize: 0,
      }
    }
    catch (error) {
      console.error('Redis flush error:', error)
    }
  }

  /**
   * Get cache statistics
   */
  async getStats(): Promise<Stats> {
    try {
      const keys = await this.keys('*')
      return {
        ...this.stats,
        keys: keys.length,
      }
    }
    catch (error) {
      console.error('Redis getStats error:', error)
      return this.stats
    }
  }

  /**
   * Close the driver connection
   */
  async close(): Promise<void> {
    try {
      if (this.closing || !this.client.connected) return
      this.closing = true
      this.client.close()
    }
    catch (error) {
      console.error('Redis close error:', error)
    }
  }

  /**
   * Get keys by tag
   */
  async getKeysByTag(tag: string): Promise<string[]> {
    try {
      const tagKey = this.getFullKey(`tag:${tag}`)
      const keys = await this.client.smembers(tagKey)
      return keys.map((k: string) => this.stripPrefix(k))
    }
    catch (error) {
      console.error('Redis getKeysByTag error:', error)
      return []
    }
  }

  /**
   * Tag a key
   */
  async tag(key: Key, tags: string[]): Promise<boolean> {
    try {
      const fullKey = this.getFullKey(key)

      // Add the key to each tag set
      const promises = tags.map((tag) => {
        const tagKey = this.getFullKey(`tag:${tag}`)
        return this.client.sadd(tagKey, fullKey)
      })

      await Promise.all(promises)
      return true
    }
    catch (error) {
      console.error('Redis tag error:', error)
      return false
    }
  }

  /**
   * Delete keys by tag
   */
  async deleteByTag(tag: string): Promise<number> {
    try {
      const keys = await this.getKeysByTag(tag)
      if (keys.length === 0)
        return 0

      const result = await this.del(keys)

      // Remove the tag set
      const tagKey = this.getFullKey(`tag:${tag}`)
      await this.client.del(tagKey)

      return result
    }
    catch (error) {
      console.error('Redis deleteByTag error:', error)
      return 0
    }
  }

  /**
   * Store a value only when the key is absent, with `SET key value NX`.
   *
   * Resolves `true` only on an OK reply; a nil reply means the key already
   * held a value, which is left untouched. Errors reject rather than resolve
   * `false`, since `false` would tell the caller someone else owns the key.
   */
  async add<T>(key: Key, value: T, ttl?: number): Promise<boolean> {
    try {
      const fullKey = this.getFullKey(key)
      const serialized = this.encode(value)
      const ttlValue = ttl ?? this.options.stdTTL

      const reply = ttlValue > 0
        ? await this.client.set(fullKey, serialized, 'NX', 'EX', String(ttlValue))
        : await this.client.set(fullKey, serialized, 'NX')

      return reply === 'OK'
    }
    catch (error) {
      console.error('Redis add error:', error)
      throw error
    }
  }

  /**
   * Increment an integer value with INCRBY, which creates an absent key at
   * `amount` and keeps the TTL of a present one.
   */
  async increment(key: Key, amount = 1): Promise<number> {
    return this.incrementBy(key, amount, 'increment')
  }

  /**
   * Decrement an integer value with DECRBY, which creates an absent key at
   * `-amount` and keeps the TTL of a present one.
   */
  async decrement(key: Key, amount = 1): Promise<number> {
    return this.incrementBy(key, amount, 'decrement')
  }

  private async incrementBy(key: Key, amount: number, op: 'increment' | 'decrement'): Promise<number> {
    if (!Number.isSafeInteger(amount))
      throw new TypeError(`Cache ${op} amount must be an integer, got ${amount}`)

    const fullKey = this.getFullKey(key)
    try {
      const result = op === 'increment'
        ? await this.client.incrby(fullKey, amount)
        : await this.client.decrby(fullKey, amount)
      return Number(result)
    }
    catch (error) {
      throw new TypeError(`Cannot ${op} cache key "${key}": ${error instanceof Error ? error.message : String(error)}`, { cause: error })
    }
  }

  /**
   * The bytes stored for `value`.
   *
   * A safe integer is written as Redis's own decimal form, which is what
   * INCRBY reads and writes, whenever the serializer reads that form back as
   * the same number (the default JSON serializer and the auto serializer
   * both do). So `add(key, 1)` or `set(key, 0)` leaves a key `increment` can
   * bump, and `get` after `increment` reads a number. Every other value, and
   * every integer under a serializer that cannot read a bare decimal, goes
   * through the serializer unchanged.
   */
  private encode(value: unknown): string | Buffer {
    if (typeof value === 'number' && Number.isSafeInteger(value)) {
      const decimal = String(value)
      try {
        if (this.options.serializer.deserialize(decimal) === value)
          return decimal
      }
      catch {
        // The serializer cannot read a bare decimal; fall through.
      }
    }

    return this.options.serializer.serialize(value)
  }

  /**
   * Get and delete a key atomically (pop)
   */
  async take<T>(key: Key): Promise<T | undefined> {
    try {
      const fullKey = this.getFullKey(key)

      // Use GETDEL command (Redis 6.2+) or fallback to GET + DEL
      try {
        const value = await this.client.send('GETDEL', [fullKey])
        if (value === null) {
          return undefined
        }
        return this.options.serializer.deserialize(value) as T
      }
      catch {
        // Fallback for older Redis versions
        const value = await this.get<T>(key)
        if (value !== undefined) {
          await this.del(key)
        }
        return value
      }
    }
    catch (error) {
      console.error('Redis take error:', error)
      return undefined
    }
  }

  /**
   * Check connection status
   */
  isConnected(): boolean {
    return this.client.connected
  }

  /**
   * Manually connect to Redis
   */
  async connect(): Promise<void> {
    await this.client.connect()
  }
}
