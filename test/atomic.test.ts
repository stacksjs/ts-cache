import type { CacheDriver } from '../src/drivers/types'
import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { MemoryDriver } from '../src/drivers/memory'
import { MemoryLRUDriver } from '../src/drivers/memory-lru'
import { createCache } from '../src/manager'

type AtomicDriver = Required<Pick<CacheDriver, 'add' | 'increment' | 'decrement'>> & CacheDriver

const drivers: Array<[string, (options?: { maxKeys?: number, deleteOnExpire?: boolean }) => AtomicDriver]> = [
  ['MemoryDriver', options => new MemoryDriver({ stdTTL: 60, checkPeriod: 0, ...options })],
  ['MemoryLRUDriver', options => new MemoryLRUDriver({ stdTTL: 60, checkPeriod: 0, ...options })],
]

for (const [name, make] of drivers) {
  describe(`${name} atomic operations`, () => {
    let driver: AtomicDriver

    beforeEach(() => {
      driver = make()
    })

    afterEach(async () => {
      await driver.flush()
      await driver.close()
    })

    describe('add', () => {
      test('stores the value when the key is absent', async () => {
        expect(await driver.add('session', { n: 1 })).toBe(true)
        expect(await driver.get('session')).toEqual({ n: 1 })
      })

      test('returns false and leaves the value when the key is present', async () => {
        await driver.set('session', 'first')
        expect(await driver.add('session', 'second')).toBe(false)
        expect(await driver.get<string>('session')).toBe('first')
      })

      test('stores the value when the existing entry has expired', async () => {
        await driver.set('session', 'stale', 0.01)
        await Bun.sleep(25)
        expect(await driver.add('session', 'fresh')).toBe(true)
        expect(await driver.get<string>('session')).toBe('fresh')
      })

      test('treats an expired entry as absent even without deleteOnExpire', async () => {
        const keep = make({ deleteOnExpire: false })
        await keep.set('session', 'stale', 0.01)
        await Bun.sleep(25)
        expect(await keep.add('session', 'fresh')).toBe(true)
        expect(await keep.get<string>('session')).toBe('fresh')
        expect((await keep.getStats()).keys).toBe(1)
        await keep.close()
      })

      test('applies the ttl, falling back to stdTTL like set', async () => {
        await driver.add('explicit', 1, 10)
        await driver.add('default', 1)
        const now = Date.now()
        expect(await driver.getTtl('explicit')).toBeLessThanOrEqual(now + 10_000)
        expect(await driver.getTtl('default')).toBeGreaterThan(now + 50_000)
      })

      test('keeps the stats bookkeeping of set', async () => {
        await driver.add('a', 'xyz')
        await driver.add('a', 'other')
        const stats = await driver.getStats()
        expect(stats.keys).toBe(1)
        expect(stats.ksize).toBe(1)
        expect(stats.vsize).toBe(3)
      })

      test('100 concurrent adds on one key store exactly once', async () => {
        const results = await Promise.all(
          Array.from({ length: 100 }, (_, i) => driver.add('race', i)),
        )
        expect(results.filter(Boolean)).toHaveLength(1)
        expect(await driver.get('race')).toBe(results.indexOf(true))
      })
    })

    describe('increment / decrement', () => {
      test('creates an absent key at amount', async () => {
        expect(await driver.increment('hits')).toBe(1)
        expect(await driver.increment('by5', 5)).toBe(5)
        expect(await driver.decrement('down')).toBe(-1)
        expect(await driver.decrement('down3', 3)).toBe(-3)
        expect(await driver.get('hits')).toBe(1)
      })

      test('adds to and subtracts from an existing integer', async () => {
        await driver.add('n', 10)
        expect(await driver.increment('n')).toBe(11)
        expect(await driver.increment('n', 4)).toBe(15)
        expect(await driver.decrement('n', 5)).toBe(10)
        expect(await driver.get<number>('n')).toBe(10)
      })

      test('keeps the existing ttl', async () => {
        await driver.set('n', 1, 5)
        const before = await driver.getTtl('n')
        await Bun.sleep(5)
        await driver.increment('n')
        expect(await driver.getTtl('n')).toBe(before)
      })

      test('restarts an expired counter', async () => {
        await driver.set('n', 41, 0.01)
        await Bun.sleep(25)
        expect(await driver.increment('n')).toBe(1)
      })

      test('rejects a stored value that is not an integer', async () => {
        await driver.set('text', 'abc')
        await driver.set('float', 1.5)
        await driver.set('numeric-string', '5')
        await expect(driver.increment('text')).rejects.toThrow('not an integer')
        await expect(driver.decrement('float')).rejects.toThrow('not an integer')
        await expect(driver.increment('numeric-string')).rejects.toThrow('not an integer')
        expect(await driver.get<string>('text')).toBe('abc')
      })

      test('rejects an amount that is not an integer', async () => {
        await expect(driver.increment('n', 0.5)).rejects.toThrow('must be an integer')
        expect(await driver.has('n')).toBe(false)
      })

      test('concurrent increments are all counted', async () => {
        await Promise.all(Array.from({ length: 100 }, () => driver.increment('count')))
        expect(await driver.get<number>('count')).toBe(100)
      })
    })
  })
}

describe('MemoryDriver add respects maxKeys like set', () => {
  test('rejects a new key when full, but reports false for a present one', async () => {
    const driver = new MemoryDriver({ maxKeys: 1, checkPeriod: 0 })
    expect(await driver.add('a', 1)).toBe(true)
    expect(await driver.add('a', 2)).toBe(false)
    await expect(driver.add('b', 1)).rejects.toThrow('Cache max keys amount exceeded')
    await expect(driver.increment('c')).rejects.toThrow('Cache max keys amount exceeded')
    await driver.close()
  })
})

describe('MemoryLRUDriver add respects maxKeys like set', () => {
  test('evicts the least recently used key when full', async () => {
    const driver = new MemoryLRUDriver({ maxKeys: 2, checkPeriod: 0 })
    await driver.add('a', 1)
    await driver.add('b', 1)
    expect(await driver.add('c', 1)).toBe(true)
    expect(await driver.has('a')).toBe(false)
    expect((await driver.getStats()).keys).toBe(2)
    await driver.close()
  })
})

describe('CacheManager atomic operations', () => {
  test('passes add, increment and decrement through to the driver', async () => {
    const cache = createCache({ driver: 'memory', checkPeriod: 0 })
    expect(await cache.add('k', 1)).toBe(true)
    expect(await cache.add('k', 2)).toBe(false)
    expect(await cache.increment('k', 2)).toBe(3)
    expect(await cache.decrement('k')).toBe(2)
    await cache.close()
  })

  test('emits set only when add stored the value', async () => {
    const cache = createCache({ driver: 'memory', checkPeriod: 0 })
    const seen: unknown[] = []
    cache.on('set', (key, value) => seen.push([key, value]))
    await cache.add('k', 1)
    await cache.add('k', 2)
    expect(seen).toEqual([['k', 1]])
    await cache.close()
  })

  test('namespaced instances prefix the key', async () => {
    const cache = createCache({ driver: 'memory', checkPeriod: 0 })
    const a = cache.namespace('a')
    const b = cache.namespace('b')

    expect(await a.add('session', 'x')).toBe(true)
    expect(await a.add('session', 'y')).toBe(false)
    expect(await b.add('session', 'z')).toBe(true)
    expect(await cache.get('a:session')).toBe('x')

    expect(await a.increment('count')).toBe(1)
    expect(await a.increment('count', 2)).toBe(3)
    expect(await b.decrement('count')).toBe(-1)
    expect(await cache.get('a:count')).toBe(3)

    const results = await Promise.all(Array.from({ length: 100 }, () => a.add('race', 1)))
    expect(results.filter(Boolean)).toHaveLength(1)
    await cache.close()
  })

  test('rejects for a custom driver without atomic support', async () => {
    const inner = new MemoryDriver({ checkPeriod: 0 })
    const legacy: CacheDriver = {
      get: k => inner.get(k),
      mget: k => inner.mget(k),
      set: (k, v, t) => inner.set(k, v, t),
      mset: e => inner.mset(e),
      del: k => inner.del(k),
      has: k => inner.has(k),
      getTtl: k => inner.getTtl(k),
      ttl: (k, t) => inner.ttl(k, t),
      flush: () => inner.flush(),
      getStats: () => inner.getStats(),
      close: () => inner.close(),
      keys: (p?: string) => inner.keys(p),
    }
    const cache = createCache({ customDriver: legacy })
    await expect(cache.add('k', 1)).rejects.toThrow('does not support atomic add')
    await expect(cache.increment('k')).rejects.toThrow('does not support atomic increment')
    await expect(cache.decrement('k')).rejects.toThrow('does not support atomic decrement')
    await cache.close()
  })
})
