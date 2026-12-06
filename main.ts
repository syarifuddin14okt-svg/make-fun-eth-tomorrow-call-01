import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const call = [
  "Call: ETH bounces to $1,435 tomorrow ($1,380-$1,460) from ~$1,334.",
  "Thesis: a crash week ends on positioning, not fundamentals. Liquidations crowded shorts in, funding flipped negative so shorts pay to stay short, and Sunday's thin book overshot while BTC held ~$43,200. Monday's returning US liquidity meets little fresh spot selling left, so the marginal flow is covering — and ETH's thinner book and higher beta squeeze harder than BTC.",
  "Invalidation: an hourly close below $1,285. A new low under the weekend washout means sellers are not done; this is another leg down, not a bounce.",
].join("\n");

// Gate: UTF-8 text, 1..600 characters, not only whitespace.
const chars = [...call].length;
if (chars < 1 || chars > 600 || call.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
