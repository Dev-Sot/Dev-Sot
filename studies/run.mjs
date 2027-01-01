import { route, terrain } from "./routing.ts";
import { replay, shortestAnomaly } from "./cache.ts";
import { schedule } from "./scheduling.ts";

const routes = ["pass", "ridge", "plain"].map(land => {
  const map = terrain(land);
  const a = route(map, "astar"), d = route(map, "dijkstra");
  return { land, astarCost: a.cost, dijkstraCost: d.cost, astarVisited: a.visited.length, dijkstraVisited: d.visited.length };
});
const trace = shortestAnomaly();
const paging = ["FIFO", "LRU"].map(policy => ({
  policy, trace, three: replay(trace, 3, policy).misses, four: replay(trace, 4, policy).misses,
}));
const jobs = [12, 2, 5, 1];
const scheduling = [0, 1].flatMap(overhead => ["FCFS", "SJF", "RR"].map(policy => {
  const { response, turnaround, time, switches } = schedule(jobs, policy, 2, overhead);
  return { policy, jobs, quantum: 2, overhead, response, turnaround, time, switches };
}));
console.log(JSON.stringify({ routes, paging, scheduling }, null, 2));
