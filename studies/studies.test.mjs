import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { route, terrain } from "./routing.ts";
import { replay, shortestAnomaly } from "./cache.ts";
import { schedule } from "./scheduling.ts";

function checkPath(grid, run) {
  const { cells, size, start, goal } = grid;
  assert.equal(run.path[0], start);
  assert.equal(run.path.at(-1), goal);
  assert.equal(run.path.slice(1).reduce((s,id) => s + cells[id], 0), run.cost);
  assert.equal(new Set(run.visited).size, run.visited.length);
  for (let j = 1; j < run.path.length; j++) {
    const a = run.path[j-1], b = run.path[j];
    const delta = Math.abs(a % size - b % size) + Math.abs(Math.floor(a/size) - Math.floor(b/size));
    assert.equal(delta, 1);
  }
}

// Independent reference: repeated relaxation of all adjacent pairs.
function oracle({ cells, size: n, start, goal }) {
  const d = cells.map(() => Infinity);
  d[start] = 0;
  for (let k = 1; k < d.length; k++) {
    let changed = false;
    for (let a = 0; a < d.length; a++) for (let b = 0; b < d.length; b++) {
      if (Math.abs(a%n - b%n) + Math.abs(Math.floor(a/n) - Math.floor(b/n)) !== 1) continue;
      if (d[b] > d[a] + cells[b]) { d[b] = d[a] + cells[b]; changed = true; }
    }
    if (!changed) break;
  }
  return d[goal];
}

test("routing: cross-check 256 deterministic grids with an independent solver", () => {
  let state = 724;
  const random = () => (state = (Math.imul(state,1664525)+1013904223)>>>0);
  for (let i=0; i<256; i++) {
    const n = i%5 + 2;
    const grid = { size:n, cells:Array.from({length:n*n}, () => 1 + random()%19),
      start:random()%(n*n), goal:random()%(n*n) };
    const best = oracle(grid);
    for (const method of ["astar","dijkstra"]) {
      const run = route(grid,method);
      checkPath(grid,run);
      assert.equal(run.cost,best);
    }
  }
});
test("routing: valid minimum-cost paths on the three published maps", () => {
  for (const land of ["pass","ridge","plain"]) {
    const map = terrain(land);
    const a=route(map,"astar"), d=route(map,"dijkstra");
    checkPath(map,a); checkPath(map,d);
    assert.equal(a.cost,d.cost);
  }
});
test("routing: no cost for the starting cell", () => {
  assert.equal(route({size:1,cells:[10],start:0,goal:0},"astar").cost,0);
});
test("routing: reject zero cost and invalid endpoints", () => {
  assert.throws(()=>route({size:1,cells:[0],start:0,goal:0},"astar"),RangeError);
  assert.throws(()=>route({size:1,cells:[1],start:0,goal:2},"astar"),RangeError);
});

test("paging: the first FIFO anomaly has length twelve in the bounded search", () => {
  assert.equal(shortestAnomaly(11),null);
  const seq = shortestAnomaly(12);
  assert.equal(seq,"123412512345");
  assert.equal(replay(seq,3,"FIFO").misses,9);
  assert.equal(replay(seq,4,"FIFO").misses,10);
});
test("paging: FIFO hits leave order intact, LRU hits update recency", () => {
  assert.equal(replay("1213",2,"FIFO").steps.at(-1).queue,"23");
  assert.equal(replay("1213",2,"LRU").steps.at(-1).queue,"13");
});
test("paging: all 6,561 length-eight traces on three pages agree with a last-use oracle", () => {
  for (let i=0;i<3**8;i++) {
    const seq = i.toString(3).padStart(8,"0");
    for (let capacity=1;capacity<=3;capacity++) {
      let expected = 0;
      for (let j=0;j<seq.length;j++) {
        const last=seq.lastIndexOf(seq[j],j-1);
        if (j===0 || last<0 || new Set(seq.slice(last+1,j)).size>=capacity) expected++;
      }
      assert.equal(replay(seq,capacity,"LRU").misses,expected);
    }
  }
});
test("paging: empty traces, repeated hits and invalid capacity", () => {
  assert.equal(replay("",3,"FIFO").misses,0);
  assert.equal(replay("AAAAA",1,"FIFO").misses,1);
  assert.throws(()=>replay("123",0,"FIFO"),RangeError);
});

test("scheduling: known response and completion times", () => {
  const jobs=[12,2,5,1];
  assert.deepEqual(schedule(jobs,"SJF").done,[20,3,8,1]);
  assert.deepEqual(schedule(jobs,"FCFS").first,[0,12,14,19]);
  assert.deepEqual(schedule(jobs,"RR",2,0).done,[20,4,14,7]);
});
test("scheduling: verify service and switch accounting for 768 schedules", () => {
  for(let a=1;a<=4;a++) for(let b=1;b<=4;b++) for(let c=1;c<=4;c++) {
    for (const policy of ["FCFS","RR","SJF"]) for(const q of [1,2,3,4]) {
      const jobs=[a,b,c], r=schedule(jobs,policy,q,1), service=[0,0,0];
      let last=-1, t=0, gaps=0;
      for (const seg of r.segments) {
        const switchCost=Number(last!==-1 && last!==seg.job);
        assert.equal(seg.start,t+switchCost);
        service[seg.job]+=seg.end-seg.start;
        gaps+=switchCost; last=seg.job; t=seg.end;
      }
      assert.deepEqual(service,jobs);
      assert.equal(r.time,a+b+c+gaps);
      assert.equal(r.switches,gaps);
    }
  }
});
test("scheduling: a single job pays no switch charge", () => {
  assert.equal(schedule([9],"RR",1,3).time,9);
  assert.throws(()=>schedule([2,3],"RR",0),RangeError);
});
test("the profile figure is generated by the current route searches", () => {
  const dir = new URL(".", import.meta.url);
  const output = execFileSync(process.execPath, ["figure.mjs"], { cwd: dir, encoding: "utf8" });
  assert.equal(output, readFileSync(new URL("routes.svg", dir), "utf8"));
});
test("recorded results are the exact output of a fresh run", () => {
  const dir=new URL(".",import.meta.url);
  const output=execFileSync(process.execPath,["run.mjs"],{cwd:dir,encoding:"utf8"});
  assert.equal(output,readFileSync(new URL("results.json",dir),"utf8"));
});
