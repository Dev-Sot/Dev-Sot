# Dev-Sot

I’m interested in algorithms and operating systems. I use small programs to see how a single change affects a result.

[Portfolio](https://portafolio-ng-gamma.vercel.app/) · [Experiment notes](./studies/README.md) · [Source and tests](./studies/)

## How much of a map does A* need to visit?

[![Weighted terrain, Dijkstra with 1,343 settled cells and A* with 764. Both routes cost 91.](./studies/routes.svg)](https://portafolio-ng-gamma.vercel.app/projects/routing)

The red route takes a long detour around the hills because high cells cost more to enter. Both searches find a route costing 91. A* settles 579 fewer cells on this map. Move the destination to see how the gap changes.

[Try the map](https://portafolio-ng-gamma.vercel.app/projects/routing) · [Search algorithm](./studies/routing.ts) · [Figure generator](./studies/figure.mjs)

## Two more experiments · 2027

**[Can an extra cache slot cause more misses?](https://portafolio-ng-gamma.vercel.app/projects/cache)**  
A search finds twelve requests that make a four-frame FIFO cache miss ten times and a three-frame cache miss nine. Replay the last request under LRU and the result reverses. [Code](./studies/cache.ts)

**[Who waits when a CPU switches jobs?](https://portafolio-ng-gamma.vercel.app/projects/scheduling)**  
On four jobs, shortest job first and round robin both average three ticks to first response. Their average completion times differ by 3.25 ticks, even with free switches. [Code](./studies/scheduling.ts)

## Reproduce the results

From the repository root with Node.js 24 installed, run

```sh
node studies/run.mjs
node --test studies/studies.test.mjs
```

[Recorded results](./studies/results.json) · [Tests](./studies/studies.test.mjs) · [Methods and attribution](https://portafolio-ng-gamma.vercel.app/methods)
