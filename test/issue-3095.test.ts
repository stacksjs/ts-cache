import { describe, expect, test } from 'bun:test'
import { Cache } from '../src'
import { MemoryDriver } from '../src/drivers/memory'

// stacksjs/ts-cache#3095
describe('maxPerformance mode uses the Map store for every operation', () => {
  const fast = () => new Cache({
    useClones: false,
    enableStats: false,
    enableEvents: false,
    stdTTL: 0,
    checkPeriod: 0,
    maxPerformance: true,
  })

  test('del, take and flushAll remove entries', () => {
    const c = fast()
    c.set('a', 1)
    expect(c.del('a')).toBe(1)
    expect(c.get('a')).toBeUndefined()
    expect(c.has('a')).toBe(false)

    c.set('b', 2)
    expect(c.take('b')).toBe(2)
    expect(c.get('b')).toBeUndefined()

    c.set('c', 3)
    c.flushAll()
    expect(c.get('c')).toBeUndefined()
    expect(c.keys()).toEqual([])
    c.close()
  })

  test('keys, mget, mset, fetch, ttl and getTtl see Map entries', () => {
    const c = fast()
    c.mset([{ key: 'x', val: 1 }, { key: 'y', val: 2 }])
    expect(c.keys().sort()).toEqual(['x', 'y'])
    expect(c.mget(['x', 'y'])).toEqual({ x: 1, y: 2 })

    expect(c.fetch('z', () => 3)).toBe(3)
    expect(c.get('z')).toBe(3)
    expect(c.fetch('z', () => 99)).toBe(3)

    expect(c.ttl('x', 60)).toBe(true)
    expect(c.getTtl('x')).toBeGreaterThan(Date.now())
    expect(c.ttl('missing', 60)).toBe(false)
    c.close()
  })

  test('maxKeys is enforced when stats are disabled', () => {
    const c = new Cache({ enableStats: false, stdTTL: 0, checkPeriod: 0, maxPerformance: true, maxKeys: 1 })
    c.set('a', 1)
    expect(() => c.set('b', 2)).toThrow()
    expect(() => c.mset([{ key: 'c', val: 3 }])).toThrow()
    c.set('a', 2)
    expect(c.get('a')).toBe(2)
    c.close()

    const d = new Cache({ enableStats: false, stdTTL: 0, checkPeriod: 0, maxKeys: 1 })
    d.set('a', 1)
    expect(() => d.set('b', 2)).toThrow()
    d.close()
  })
})

describe('plain-object stores do not expose Object.prototype keys', () => {
  test('Cache treats prototype names as missing and stores __proto__', () => {
    const c = new Cache({ stdTTL: 0, checkPeriod: 0 })
    expect(c.has('constructor')).toBe(false)
    expect(c.get('toString')).toBeUndefined()
    expect(c.has('valueOf')).toBe(false)
    c.set('__proto__', { x: 1 })
    expect(c.get('__proto__')).toEqual({ x: 1 })
    expect(c.keys()).toEqual(['__proto__'])
    c.flushAll()
    expect(c.has('constructor')).toBe(false)
    c.set('__proto__', 2)
    expect(c.keys()).toEqual(['__proto__'])
    c.close()
  })

  test('MemoryDriver treats prototype names as missing and stores __proto__', async () => {
    const m = new MemoryDriver({ checkPeriod: 0 })
    expect(await m.has('constructor')).toBe(false)
    expect(await m.get('toString')).toBeUndefined()
    await m.set('__proto__', { x: 1 })
    expect(await m.keys()).toEqual(['__proto__'])
    expect(await m.get('__proto__')).toEqual({ x: 1 })
    await m.flush()
    expect(await m.has('constructor')).toBe(false)
    await m.close()
  })
})

describe('numeric key 0', () => {
  test('ttl and getTtl accept key 0', () => {
    const c = new Cache({ stdTTL: 0, checkPeriod: 0 })
    c.set(0, 'zero')
    expect(c.get(0)).toBe('zero')
    expect(c.getTtl(0)).toBe(0)
    expect(c.ttl(0, 60)).toBe(true)
    expect(c.getTtl(0)).toBeGreaterThan(Date.now())
    c.close()
  })
})
