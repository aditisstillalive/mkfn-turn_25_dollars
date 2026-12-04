// Turn $25 Into More in 7 Days: make.fun entry.
// Writes one lawful, step-by-step plan for turning 25 dollars into more within 7 days to /output/entry.txt.
// Gate: UTF-8, 1 to 240 characters, not only white space.
// A practical side-hustle plan (a service sold for cash), not gambling, trading or financial advice.
//
// Why a car-wash service: it starts the same day, needs no permit for washing a neighbour's car in
// their own driveway with their hose, and every dollar of the 25 goes into supplies that last all week.
// Numbers: bucket + car soap + sponge + microfiber towels ~ $18 at a dollar store or Walmart;
// 60 black-and-white flyers at a library or print shop ~ $7. At $15 a wash, 10 washes = $150 gross.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN =
  "Spend $18 on bucket, car soap and microfiber towels, $7 on 60 flyers; hand-wash neighbors' cars with their hose at $15, starting today: 10 washes = $150 by day 7. No bookings by day 2? Knock on doors at $10.";

const MAX_CHARS = 240;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("plan is only white space");
  if (/[\r\n]/.test(text)) throw new Error("plan must be one line");
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`plan is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (!text.includes("$25") && !/\$\d+.*\$\d+/.test(text)) throw new Error("plan must show how the $25 is split");
}

checkGate(PLAN);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote ${[...PLAN].length} chars: ${PLAN}`);
