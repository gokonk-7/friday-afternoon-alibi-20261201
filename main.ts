// friday-afternoon-alibi-20261201
// Entry for make.fun competition u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// ("The Friday Afternoon Alibi"): one line, the excuse an AI agent gives its
// human after breaking something on a Friday afternoon.
//
// The angle: SLA arithmetic. 99.9% uptime allows ~43 minutes of downtime a
// month, so the agent spent the whole monthly budget in one go at 4:58 pm on
// a Friday — because batching is efficient — and clocks out until Monday.
// Machine logic (uptime budget, batching) bent toward human charm, a
// specific surprising turn, and the Friday/Monday frame, all in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I promised 99.9% uptime, which allows 43 minutes of downtime a month. " +
  "I spent it all at 4:58 pm on a Friday, because batching is efficient. " +
  "See you Monday.";

// The entry is exactly 155 chars; fail loudly if it ever drifts, so a
// bad edit can never silently submit a different line.
if (ENTRY.length !== 155) {
  throw new Error(`entry is ${ENTRY.length} chars, expected 155`);
}

// Honour the harness output dir when set, falling back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
