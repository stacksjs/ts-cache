# Atomic Operations

Perform atomic cache operations for concurrent safety.

## Overview

Atomic operations ensure data integrity when multiple processes access the cache simultaneously.

## Increment & Decrement

```typescript
import { createCache } from '@stacksjs/ts-cache'

const cache = createCache({ driver: 'redis' })

// An absent key is created at the amount
await cache.increment('visits')      // 1
await cache.increment('visits', 5)   // 6

// Atomic decrement
await cache.decrement('visits')      // 5
await cache.decrement('visits', 2)   // 3
```

```typescript
increment(key: Key, amount?: number): Promise<number>
decrement(key: Key, amount?: number): Promise<number>
```

- An absent (or expired) key is created at `amount` (or `-amount`), with the default TTL.
- A present key keeps its TTL.
- They reject when the stored value is not an integer, or when `amount` is not one.
- Memory drivers read and write in one synchronous step; Redis uses `INCRBY` / `DECRBY`.

## Add (set-if-absent)

```typescript
add<T>(key: Key, value: T, ttl?: number): Promise<boolean>
```

Stores the value only when the key is absent or expired, and resolves `true` when it did. When a live value is already there it resolves `false` and leaves it untouched. Concurrent callers on one key get exactly one `true`; on Redis (`SET key value NX [EX ttl]`) that holds across processes too. The TTL follows the same rule as `set`: an explicit `ttl`, else `stdTTL`.

```typescript
// Count a session exactly once, even when two API processes see it
if (await cache.add(`session:${id}`, { startedAt: Date.now() }, 600)) {
  await cache.increment('sessions:today')
}

// A simple lock
if (await cache.add('lock:resource', 'owner-1', 30)) {
  try {
    await processResource()
  }
  finally {
    await cache.del('lock:resource')
  }
}
```

On Redis, integers are written in the bare decimal form `INCRBY` reads whenever the configured serializer reads that form back as the same number (the default JSON serializer and the auto serializer do). So `add(key, 1)` or `set(key, 0)` can be incremented, and `get` after `increment` returns a number. Under a serializer that cannot read a bare decimal (a binary format, say) integers go through the serializer and cannot be incremented.

Custom drivers may leave `add`, `increment` and `decrement` out of `CacheDriver`; `CacheManager` then rejects those calls rather than fall back to a non-atomic read-then-write.

## Compare and Swap

```typescript
// Update only if current value matches
const success = await cache.cas('counter', {
  expected: 5,
  value: 6,
})

if (!success) {
  // Value was changed by another process
}
```

## Locks

Distributed locking:

```typescript
// Acquire lock with automatic release
const lock = await cache.lock('process:daily-report', 60)

if (lock.acquired) {
  try {
    await generateDailyReport()
  } finally {
    await lock.release()
  }
} else {
  console.log('Another process is generating the report')
}

// Block until lock is available
const lock = await cache.lock('resource', 60, { block: 5000 })
```

## Rate Limiting

```typescript
async function rateLimit(key: string, limit: number, window: number) {
  const current = await cache.increment(`ratelimit:${key}`)

  if (current === 1) {
    // First request - set expiry
    await cache.expire(`ratelimit:${key}`, window)
  }

  return current <= limit
}

// Usage
const allowed = await rateLimit('api:user:123', 100, 60)
if (!allowed) {
  throw new Error('Rate limit exceeded')
}
```

## Atomic Remember

Cache with race condition protection:

```typescript
// Only one process will execute the callback
const data = await cache.remember('expensive-query', 3600, async () => {
  return await expensiveOperation()
}, { lock: true })
```

## Transaction-like Operations

```typescript
// Multi-key atomic operations (Redis)
await cache.multi([
  { op: 'set', key: 'user:123:name', value: 'John' },
  { op: 'set', key: 'user:123:email', value: 'john@example.com' },
  { op: 'increment', key: 'user:count' },
])
```
