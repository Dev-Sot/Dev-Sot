// A small model of one learner, one study day and one cumulative count.
// All inputs are synthetic. Run with node --test progress.test.mjs.
import { deepStrictEqual, equal } from 'node:assert/strict'
import { test } from 'node:test'

// Daily snapshots can include the same answers. Adding them counts overlaps twice.
function mergeSnapshots(left, right) {
  return Math.max(left, right)
}

// Alternative for independent offline writers. Each installation increments only
// its own component. A backup is a copy, never an additional writer.
function mergeByWriter(left, right) {
  const merged = new Map(left)
  for (const [writer, count] of right) {
    merged.set(writer, Math.max(merged.get(writer) ?? 0, count))
  }
  return merged
}

function total(counters) {
  return [...counters.values()].reduce((sum, count) => sum + count, 0)
}

test('a stale backup and a retry both leave the count at 12', () => {
  const synced = mergeSnapshots(12, 10)
  equal(synced, 12)
  equal(mergeSnapshots(synced, 10), 12)
})

test('order, grouping and repeated delivery do not change the maximum', () => {
  for (let a = 0; a <= 20; a++) {
    equal(mergeSnapshots(a, a), a)
    for (let b = 0; b <= 20; b++) {
      equal(mergeSnapshots(a, b), mergeSnapshots(b, a))
      for (let c = 0; c <= 20; c++) {
        equal(mergeSnapshots(mergeSnapshots(a, b), c),
              mergeSnapshots(a, mergeSnapshots(b, c)))
      }
    }
  }
})

test('two totals cannot distinguish overlapping and independent work', () => {
  // Both histories produce exactly the same snapshots.
  const historyA = [10 + 2, 10 + 3] // 15 distinct answers
  const historyB = [12, 12 + 1]    // 13 distinct answers
  deepStrictEqual(historyA, historyB)
  equal(mergeSnapshots(...historyA), 13)
  equal(mergeSnapshots(...historyB), 13)
})

test('a counter per writer preserves both offline increments on retry', () => {
  // The first ten answers originated on the phone and were copied to the tablet.
  const phone = new Map([['phone', 12]])
  const tablet = new Map([['phone', 10], ['tablet', 3]])
  const synced = mergeByWriter(phone, tablet)
  equal(total(synced), 15)
  deepStrictEqual(mergeByWriter(tablet, phone), synced)
  deepStrictEqual(mergeByWriter(synced, tablet), synced)
  deepStrictEqual(mergeByWriter(synced, phone), synced)
})

test('a shared history on three devices survives delayed snapshots', () => {
  const a = new Map([['a', 8], ['b', 2]])
  const b = new Map([['b', 4], ['a', 6]])
  const c = new Map([['a', 5], ['c', 3]])
  const synced = mergeByWriter(mergeByWriter(a, b), c)
  deepStrictEqual(synced, mergeByWriter(a, mergeByWriter(b, c)))
  equal(total(synced), 15)
  deepStrictEqual(mergeByWriter(synced, new Map([['a', 2]])), synced)
})
