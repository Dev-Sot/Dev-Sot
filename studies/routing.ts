// Costs are paid on entry. The grid is square and has four-way connectivity.
export type Landscape = "pass" | "ridge" | "plain";
export type Grid = { size: number; cells: number[]; start: number; goal: number };

export function terrain(land: Landscape = "pass"): Grid {
  const size = 41;
  const cells = Array.from({ length: size ** 2 }, (_, i) => {
    const x = i % size, y = Math.floor(i / size);
    const hill = (a: number, b: number, w: number, h: number) =>
      Math.exp(-(((x - a) / w) ** 2 + ((y - b) / h) ** 2));
    if (land === "plain") return 1;
    if (land === "ridge") return 1 + Math.round(13 * hill(19, 25, 3.8, 14) + 7 * hill(29, 7, 6, 5));
    return 1 + Math.round(15 * hill(13, 11, 6, 7) + 11 * hill(24, 27, 7, 5) +
      8 * hill(30, 13, 5, 6) + 4 * hill(5, 30, 5, 6) + 4 * hill(36, 32, 6, 7));
  });
  return { size, cells, start: 24 * size + 1, goal: 17 * size + 39 };
}

type Entry = { id: number; cost: number; score: number };
// For a tie, prefer the deeper route and then a stable row-major order.
function before(a: Entry, b: Entry) {
  return a.score < b.score || (a.score === b.score &&
    (a.cost > b.cost || (a.cost === b.cost && a.id < b.id)));
}

class Frontier {
  heap: Entry[] = [];
  add(item: Entry) {
    let i = this.heap.length;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!before(item, this.heap[p])) break;
      this.heap[i] = this.heap[p];
      i = p;
    }
    this.heap[i] = item;
  }
  take() {
    const first = this.heap[0];
    const tail = this.heap.pop()!;
    if (this.heap.length) {
      let i = 0;
      while (2 * i + 1 < this.heap.length) {
        let child = 2 * i + 1;
        if (child + 1 < this.heap.length && before(this.heap[child + 1], this.heap[child])) child++;
        if (!before(this.heap[child], tail)) break;
        this.heap[i] = this.heap[child];
        i = child;
      }
      this.heap[i] = tail;
    }
    return first;
  }
}

export function route(grid: Grid, method: "astar" | "dijkstra") {
  const { size: n, cells, start, goal } = grid;
  if (!Number.isSafeInteger(n) || n < 1 || cells.length !== n * n ||
      [start, goal].some(v => !Number.isInteger(v) || v < 0 || v >= cells.length) ||
      cells.some(v => !Number.isSafeInteger(v) || v < 1 || v > Number.MAX_SAFE_INTEGER / (cells.length + 2 * n)))
    throw new RangeError("Expected a square grid with positive integer entry costs and valid endpoints");
  const bound = (i: number) => method === "dijkstra" ? 0 :
    Math.abs(i % n - goal % n) + Math.abs(Math.floor(i / n) - Math.floor(goal / n));
  const distance = cells.map(() => Infinity), prev = cells.map(() => -1);
  const visited: number[] = [];
  const q = new Frontier();
  q.add({ id: start, cost: 0, score: bound(start) });
  distance[start] = 0;
  while (q.heap.length) {
    const { id, cost } = q.take();
    if (cost !== distance[id]) continue;
    visited.push(id);
    if (id === goal) break;
    const neighbors = [id - n, id + n];
    if (id % n > 0) neighbors.push(id - 1);
    if (id % n < n - 1) neighbors.push(id + 1);
    for (const v of neighbors) {
      if (v < 0 || v >= cells.length) continue;
      const alt = cost + cells[v];
      if (alt >= distance[v]) continue;
      distance[v] = alt;
      prev[v] = id;
      q.add({ id: v, cost: alt, score: alt + bound(v) });
    }
  }
  const path: number[] = [];
  for (let v = goal; v !== -1; v = prev[v]) path.push(v);
  return { cost: distance[goal], path: path.reverse(), visited };
}
