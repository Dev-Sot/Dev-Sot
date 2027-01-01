// All jobs arrive at t=0. Each has a known CPU burst, with no blocking or I/O.
export type Policy = "FCFS" | "SJF" | "RR";
export type Segment = { job: number; start: number; end: number };
export function schedule(bursts: number[], policy: Policy, quantum = 2, overhead = 0) {
  if (bursts.length < 1 || bursts.length > 32 ||
      [...bursts, quantum].some(x => !Number.isSafeInteger(x) || x <= 0 || x > 1000) ||
      !Number.isSafeInteger(overhead) || overhead < 0 || overhead > 1000)
    throw new RangeError("Use 1–32 jobs, positive integer bursts and quantum, and nonnegative switch cost (at most 1000)");
  const remaining = bursts.slice();
  const ready = bursts.map((_, i) => i);
  if (policy === "SJF") ready.sort((a, b) => bursts[a] - bursts[b] || a - b);
  const first = bursts.map(() => -1), done = bursts.map(() => 0);
  const segments: Segment[] = [];
  let time = 0, previous = -1, switches = 0;
  while (ready.length) {
    const job = ready.shift()!;
    if (previous !== -1 && job !== previous) {
      switches++;
      time += overhead;
    }
    if (first[job] < 0) first[job] = time;
    const duration = policy === "RR" ? Math.min(remaining[job], quantum) : remaining[job];
    segments.push({ job, start: time, end: time + duration });
    time += duration;
    remaining[job] -= duration;
    if (remaining[job]) ready.push(job);
    else done[job] = time;
    previous = job;
  }
  const mean = (xs: number[]) => xs.reduce((sum, x) => sum + x, 0) / xs.length;
  return { segments, first, done, response: mean(first), turnaround: mean(done), time, switches };
}
