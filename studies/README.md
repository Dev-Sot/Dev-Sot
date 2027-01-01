# Systems experiments

Three small, deterministic programs, all written in TypeScript. The interactive pages and these command-line runs use the same algorithms. Each input is synthetic. The results count simulated events, not execution time on a particular machine.

## Reproduce the results

Use Node.js 24 from this directory. No packages, accounts or network access are needed after checkout.

```sh
node run.mjs
node figure.mjs > routes.svg
node --test studies.test.mjs
```

[figure.mjs](figure.mjs) draws the profile comparison from the two searches. [run.mjs](run.mjs) sets the inputs. [results.json](results.json) records the output. The [test suite](studies.test.mjs) reruns the program and checks that the two outputs match byte for byte. It also checks the algorithms independently of that snapshot.

## 1. Route search on weighted terrain

[Interactive figure](https://portafolio-ng-gamma.vercel.app/projects/routing) · [Implementation](routing.ts)

A 41 × 41 grid has 1,681 cells. Each move enters a horizontal or vertical neighbor and pays that cell’s cost. The starting cell is free. Coordinates are zero-based. The route starts at (1, 24) and ends at (39, 17).

Both searches use the same binary heap. Dijkstra orders entries by the cost already paid. A* adds the Manhattan distance to the goal. Since each move costs at least one and can reduce the remaining distance by at most one, this estimate is a consistent lower bound. Equal priorities favor a larger accumulated cost, then a smaller cell ID.

| Map | Minimum cost | Cells settled by Dijkstra | Cells settled by A* |
| --- | ---: | ---: | ---: |
| Pass | 91 | 1,343 | 764 |
| Ridge | 95 | 1,554 | 934 |
| Plain | 45 | 1,443 | 46 |

A settled cell is counted when its current best entry leaves the heap, including the goal. Stale heap entries are ignored. On the plain the heuristic is exact and the tie rule favors continuing toward the goal. These counts depend on the map and tie rule. They do not establish a speedup in milliseconds.

An independent relaxation solver checks both implementations on 256 generated small grids. Separate assertions verify every step, endpoint and reported cost.

Background reading · [Amit Patel, Introduction to A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## 2. A cache that misses more often when it grows

[Interactive figure](https://portafolio-ng-gamma.vercel.app/projects/cache) · [Implementation](cache.ts)

Start two empty first-in, first-out caches with three and four frames. The program searches sequences over five page labels. After each reference it stores both ordered queues and the difference between their cumulative miss counts. Two prefixes reaching the same triple have identical continuations, so only the first is retained.

Breadth-first search checks shorter sequences first. The search finds no positive difference through depth eleven. At twelve, it returns `123412512345`, a classic example of Bélády’s anomaly. The smaller cache misses nine times and the larger one ten times. Least recently used eviction yields ten and eight on the same input.

The minimality result is limited to the stated capacities, alphabet and initial state. A cache hit changes recency under LRU but leaves insertion order untouched under FIFO. The tests also compare LRU with a last-use oracle on all 6,561 eight-request traces over three labels.

Background reading · [Operating Systems: Three Easy Pieces, chapter 22](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf)

## 3. The cost of a shorter time slice

[Interactive figure](https://portafolio-ng-gamma.vercel.app/projects/scheduling) · [Implementation](scheduling.ts)

Four jobs arrive at time zero with CPU bursts of 12, 2, 5 and 1 ticks. The first-come policy preserves this order. Shortest job first sorts by known burst length. Round robin cycles through unfinished jobs, using a quantum of two ticks by default.

A switch costs time only if a different job takes over. Starting the first job or extending the only remaining job incurs no charge. Response measures time until first service. Turnaround measures time until completion.

| Policy | Switches | Mean response, free switches | Mean turnaround, free switches | Mean turnaround, one tick per switch |
| --- | ---: | ---: | ---: | ---: |
| First come, first served | 3 | 11.25 | 16.25 | 17.75 |
| Shortest job first | 3 | 3.00 | 8.00 | 9.50 |
| Round robin | 8 | 3.00 | 11.25 | 16.00 |

With one tick per switch, round robin spends eight ticks switching and twenty in service. Real scheduling also depends on arrival times, unknown job lengths, processor count and I/O. This single-core model deliberately holds those variables fixed. Tests check service conservation and switching across 768 schedules.

Background reading · [Operating Systems: Three Easy Pieces, chapter 7](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf)

## Provenance

These implementations and tests were built for this portfolio with coding-assistant support. The references above explain the underlying algorithms. All measurements here come from the included programs.
