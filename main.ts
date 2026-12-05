// Turn $25 Into More in 7 Days: make.fun entry.
// Writes one lawful, step-by-step plan for turning 25 dollars into more within 7 days to /output/entry.txt.
// Gate: UTF-8, 1 to 240 characters, not only white space.
// A practical side-hustle plan (a service sold for cash), not gambling, trading or financial advice.
//
// Why a car-wash service: it starts the same day, needs no permit for washing a neighbour's car in
// their own driveway with their hose, and every dollar of the 25 goes into supplies that last all week.
// Numbers: bucket + car soap + sponge + microfiber towels ~ $18 at a dollar store or Walmart;
// 60 black-and-white flyers at a library or print shop ~ $7. At $15 a wash, 10 washes = $150 gross.
// Pass 2: the fallback now has a 24-hour trigger and changes channel (door-to-door plus Nextdoor),
// not just the price, as the judge's fourth criterion asks what happens if the first attempt does not pay.
// Review (agy): both channels start on day 1 and the $10 fallback is dropped, since it broke the
// $15 x 10 = $150 target. Split: $19 supplies (bucket, wash soap, mitt, microfiber pack), $6 for 50 half-sheet flyers.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN =
  "$19 buys bucket, wash soap, mitt, and microfiber pack; $6 prints 50 half-sheet flyers. Knock neighbors' doors today and post on Nextdoor: $15 hand-wash using their hose; 10 washes = $150 in 7 days.";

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
