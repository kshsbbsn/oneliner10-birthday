// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Drafts considered:
// - "I remembered your birthday perfectly; I just celebrated it in my head so hard I assumed you'd felt the vibes."
// - "I didn't forget — I outsourced remembering to future me, and that guy has been dodging my calls all week."
// - "Your birthday is saved in my phone under 'Do Not Forget,' which, in hindsight, was doing a lot of heavy lifting."
// - "I set three alarms, snoozed all three in my sleep, and woke up fluent in regret."
// Picked the leap-year one: specific, human, and the excuse doubles as a compliment.
// Revision: lead with the denial and end on "You're welcome" so the excuse
// lands as a favor, not an apology.
const entry =
  "I didn't forget your birthday — my phone moved it to a leap year, so legally you're still 29 until 2028. You're welcome.";

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}
console.log(entry);
