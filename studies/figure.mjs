// Run "node figure.mjs > routes.svg" to regenerate the profile figure.
import { route, terrain } from "./routing.ts";

const map = terrain("pass");
const { size } = map;
const dijkstra = route(map, "dijkstra");
const astar = route(map, "astar");
const point = i => [i % size + 0.5, Math.floor(i / size) + 0.5].join(",");

function panel(x, heading, caption, run) {
  const seen = new Set(run?.visited ?? []);
  // Batch equal shades into one SVG path per fill and opacity.
  const groups = new Map();
  map.cells.forEach((cost, i) => {
    const blue = seen.has(i);
    const color = blue ? "#94bcff" : "#8498c1";
    const opacity = run ? (blue ? 0.50 : 0.07) + cost * 0.025 : 0.06 + cost * 0.055;
    const key = 'fill="' + color + '" opacity="' + opacity.toFixed(3) + '"';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push("M" + i % size + " " + Math.floor(i / size) + "h.94v.94h-.94Z");
  });
  const cells = Array.from(groups, ([attr, paths]) =>
    '<path ' + attr + ' d="' + paths.join("") + '"/>'
  );
  const points = (run ?? astar).path.map(point).join(" ");
  return [
    '<g transform="translate(' + x + ',0)">',
    '<text x="102.5" y="30" font-weight="bold">' + heading + '</text>',
    '<g transform="translate(0,46) scale(5)">',
    ...cells,
    '<polyline points="' + points + '" fill="none" stroke="#ff837c" stroke-width=".54" stroke-linejoin="round"/>',
    ...[map.start, map.goal].map(i =>
      '<circle transform="translate(' + point(i) + ')" r=".75" fill="#ff837c"/>'),
    '</g>',
    '<text x="102.5" y="278" fill="#bccff4" font-size="16">' + caption + '</text>',
    '</g>'
  ].join("\n");
}

const count = run => run.visited.length.toLocaleString("en-US") + " settled";
console.log([
  '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="300" viewBox="0 0 720 300">',
  '<title>Route comparison on the pass terrain</title>',
  '<rect width="720" height="300" fill="#0e1323"/>',
  '<g fill="#eef4ff" font-family="system-ui, sans-serif" font-size="18" text-anchor="middle">',
  panel(22, "Terrain", "Route cost " + astar.cost),
  panel(257.5, "Dijkstra", count(dijkstra), dijkstra),
  panel(493, "A*", count(astar), astar),
  '</g></svg>'
].join("\n"));
