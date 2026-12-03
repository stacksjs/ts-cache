import { afterAll, describe, expect, test } from 'bun:test'
import { RedisClient } from 'bun'
import { Buffer } from 'node:buffer'
import process from 'node:process'
import { RedisDriver } from '../src/drivers/redis'
import { createCache } from '../src/manager'
import { AutoSerializer, StringSerializer } from '../src/serializers'

const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379/0'

/** Whether a Redis server answers at `url`, so the live tests can skip without one. */
async function reachable(): Promise<boolean> {
  const probe = new RedisClient(url, { connectionTimeout: 500, autoReconnect: false, maxRetries: 0 })
  try {
    await Promise.race([probe.send('PING', []), Bun.sleep(1000).then(() => { throw new Error('timeout') })])
    return true
  }
  catch {
    return false
  }
  finally {
    try {
      probe.close()
    }
    catch {}
  }
}

const live = await reachable()

describe('RedisDriver integer encoding', () => {
  // No server needed: encode() only consults the serializer.
  const encode = (driver: RedisDriver, value: unknown): unknown => (driver as any).encode(value)

  test('writes an integer as the bare decimal INCRBY reads, under the default serializer', () => {
    const driver = new RedisDriver({ url })
    expect(encode(driver, 1)).toBe('1')
    expect(encode(driver, -42)).toBe('-42')
    expect(encode(driver, 1.5)).toBe('1.5')
    expect(encode(driver, { n: 1 })).toBe('{"n":1}')
  })

  test('writes an integer as a bare decimal under the auto serializer, which reads it back', () => {
    const driver = new RedisDriver({ url, serializer: new AutoSerializer() })
    expect(encode(driver, 7)).toBe('7')
    expect(encode(driver, 'x')).toBe('{"__type":"string","__value":"x"}')
  })

  test('leaves integers to a serializer that cannot read a bare decimal back', () => {
    const strings = new StringSerializer()
    expect(encode(new RedisDriver({ url, serializer: strings }), 7)).toBe(strings.serialize(7))
    // A binary format whose decoder rejects anything it did not write.
    const tagged = {
      serialize: (v: unknown) => Buffer.from(`T${JSON.stringify(v)}`),
      deserialize: (d: string | Buffer) => {
        const text = d.toString()
        if (!text.startsWith('T'))
          throw new Error('not tagged')
        return JSON.parse(text.slice(1))
      },
    }
    expect(encode(new RedisDriver({ url, serializer: tagged }), 7)).toEqual(Buffer.from('T7'))
  })
})

describe.skipIf(!live)('RedisDriver atomic operations (live)', () => {
  const prefix = `ts-cache:atomic:${process.pid}`
  const driver = new RedisDriver({ url, prefix })
  const other = new RedisDriver({ url, prefix })

  afterAll(async () => {
    await driver.flush()
    await driver.close()
    await other.close()
  })

  test('add stores when absent and leaves a present value', async () => {
    expect(await driver.add('session', { n: 1 })).toBe(true)
    expect(await driver.add('session', { n: 2 })).toBe(false)
    expect(await driver.get('session')).toEqual({ n: 1 })
  })

  test('add applies the ttl, falling back to stdTTL', async () => {
    expect(await driver.add('expiring', 1, 30)).toBe(true)
    const expiresAt = await driver.getTtl('expiring')
    expect(expiresAt).toBeGreaterThan(Date.now())
    expect(expiresAt).toBeLessThanOrEqual(Date.now() + 30_000)

    const std = new RedisDriver({ url, prefix, stdTTL: 30 })
    expect(await std.add('std', 1)).toBe(true)
    expect(await std.getTtl('std')).toBeGreaterThan(Date.now())
    await std.close()
  })

  test('add stores again after expiry', async () => {
    expect(await driver.add('brief', 'a', 1)).toBe(true)
    await Bun.sleep(1100)
    expect(await driver.add('brief', 'b', 1)).toBe(true)
    expect(await driver.get<string>('brief')).toBe('b')
  })

  test('100 concurrent adds across two connections store exactly once', async () => {
    const results = await Promise.all(
      Array.from({ length: 100 }, (_, i) => (i % 2 ? driver : other).add('race', i)),
    )
    expect(results.filter(Boolean)).toHaveLength(1)
  })

  test('increment reads what add wrote, keeps the ttl, and get returns a number', async () => {
    expect(await driver.add('count', 1, 30)).toBe(true)
    expect(await driver.increment('count')).toBe(2)
    expect(await driver.increment('count', 3)).toBe(5)
    expect(await driver.decrement('count', 2)).toBe(3)
    expect(await driver.get('count')).toBe(3)
    expect(await driver.getTtl('count')).toBeGreaterThan(Date.now())
  })

  test('increment creates an absent key and rejects a non-integer value', async () => {
    expect(await driver.increment('fresh', 4)).toBe(4)
    expect(await driver.decrement('fresh-down')).toBe(-1)
    await driver.set('text', 'abc')
    await expect(driver.increment('text')).rejects.toThrow('Cannot increment cache key "text"')
  })

  test('increment works on a value add wrote under the auto serializer', async () => {
    const auto = new RedisDriver({ url, prefix, serializer: new AutoSerializer() })
    expect(await auto.add('auto-count', 1)).toBe(true)
    expect(await auto.increment('auto-count')).toBe(2)
    expect(await auto.get('auto-count')).toBe(2)
    await auto.close()
  })

  test('namespaced manager prefixes the key', async () => {
    const cache = createCache({ customDriver: driver }).namespace('ns')
    expect(await cache.add('k', 1)).toBe(true)
    expect(await cache.add('k', 1)).toBe(false)
    expect(await cache.increment('k')).toBe(2)
    expect(await driver.get('ns:k')).toBe(2)
  })
})
