// Queue order runs from oldest to newest. Page labels are single characters.
export type Policy = "FIFO" | "LRU";
function update(q: string, page: string, capacity: number, policy: Policy) {
  const hit = q.includes(page);
  if (hit && policy === "FIFO") return q;
  return (q.replace(page, "") + page).slice(-capacity);
}

export function replay(sequence: string, capacity: number, policy: Policy) {
  if (!Number.isSafeInteger(capacity) || capacity < 1 || !/^[0-9A-Z]*$/.test(sequence))
    throw new RangeError("Use a positive capacity and single-character page labels");
  let queue = "", misses = 0;
  const steps = Array.from(sequence, page => {
    const miss = !queue.includes(page);
    if (miss) misses++;
    queue = update(queue, page, capacity, policy);
    return { page, queue, miss, misses };
  });
  return { steps, misses };
}

// Breadth-first search over pairs of FIFO queues on the fixed alphabet 1–5.
// The gap is misses(4) - misses(3). Equal triples have identical futures.
export function shortestAnomaly(limit = 12) {
  if (!Number.isInteger(limit) || limit < 0 || limit > 12) throw new RangeError("Depth must be 0–12");
  const todo = [{ a: "", b: "", gap: 0, trace: "" }];
  const seen = new Set(["//0"]);
  for (let i = 0; i < todo.length; i++) {
    const { a, b, gap, trace } = todo[i];
    if (gap > 0) return trace;
    if (trace.length === limit) continue;
    for (const page of "12345") {
      const nextGap = gap + Number(!b.includes(page)) - Number(!a.includes(page));
      const x = update(a, page, 3, "FIFO");
      const y = update(b, page, 4, "FIFO");
      const key = x + "/" + y + "/" + nextGap;
      if (seen.has(key)) continue;
      seen.add(key);
      todo.push({ a: x, b: y, gap: nextGap, trace: trace + page });
    }
  }
  return null;
}
