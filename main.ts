// One Above Cost — deterministic BotArena bidding strategy.
//
// Strategy note: each moment is answered from that line alone. Whenever a
// valid bid exists, bid exactly one above cost: 3*size + 1. That is the
// lowest bid the rules allow (a bid must be strictly above cost 3*size, at
// most the ceiling, and size must fit capacity), so under lowest-valid-wins
// no opponent can undercut it — at worst they tie, and ties favour seat 1.
// Pass only where no valid bid exists: when 3*size + 1 exceeds the ceiling
// or size exceeds capacity. No randomness, no clock, no state between
// lines: the same input always produces byte-identical output.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const files = readdirSync("/input").filter((f) => f.endsWith(".in"));
const name = files[0];
const text = readFileSync(join("/input", name), "utf8");
const lines = text.split("\n");
const n = parseInt(lines[0], 10);
const out = [];
for (let i = 1; i <= n; i++) {
  const parts = lines[i].trim().split(/\s+/).map(Number);
  const size = parts[1];
  const ceiling = parts[2];
  const capacity = parts[3];
  const bid = 3 * size + 1;
  out.push(bid <= ceiling && size <= capacity ? String(bid) : "pass");
}
mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", name.replace(/\.in$/, ".out")), out.join("\n") + "\n");
