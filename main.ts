// Sell Ice to a Penguin in One Line — make.fun entry
// (u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
// Writes the chosen one-line pitch to /output/entry.txt.
//
// PASS 1 (2026-12-01, before the 20:35 WIB 2 Dec deadline):
// Five candidates, each scored as data against the judge brief in
// criterion order. The winner is picked by the code, not by hand.
//
// JUDGE BRIEF, most important first:
//   1. One line that pitches ice to a penguin (the gate: a line drifting
//      off subject loses to any pitch that sells ice to a penguin).
//   2. Funnier: a real laugh on a first read, not a tired pun or mild smile.
//   3. More convincing: gives the penguin a reason to want the ice.
//   4. More original: sidesteps the snow, cold and fish jokes a hundred
//      other lines will reach for.
//   5. Spends its 199 characters well: clean setup, sharp turn, nothing
//      wasted, no run-on. Length for its own sake does not count.
// Scores are [c1, c2, c3, c4, c5], each 0-5, total out of 25. The gate
// (criterion 1 + the sealed scorer: UTF-8, 1-199 chars, not only
// whitespace, one line) is checked first: a candidate failing it is out
// whatever its other scores. Ties on total go to fewer bytes — the
// judge's own tie-break.
//
// LESSONS APPLIED (lessons-from-the-top.md):
// - Pitch winners: second person + concrete scene + risk-reversal /
//   price close; fill the allowance with a second beat.
// - Named artifact + concrete number + specific mechanism + absurd
//   count + escalation still running (cf. vacuum-alibi winner: cliff
//   sensors, 41 circles, something beeped back).
// - Flat statement, reader completes the joke; never narrate the effect.
// - Penguin currency is pebbles (gentoo pebble-gifting: globally known,
//   specific, NOT a snow/cold/fish joke). No snow, cold, fish, winter
//   anywhere in any candidate — criterion 4 bans exactly those.
//
// CANDIDATES (pass 1):
// 1. "Block No. 7, cut from the shelf your grandfather slid down —
//    twelve penguins already traded their best pebble for a cube, and
//    the thirteenth is waddling over now." — 162c — [5,4,5,4,4] = 22.
//    Named block + provenance (grandfather's shelf) + social proof (12
//    trades) + escalation still running (13th waddling over now).
//    The buyer is "you" via your grandfather; the close is urgency.
//    Weakness: 37 chars of allowance unspent, no price stated.
// 2. "This cube holds your reflection clearer than the sea you slide
//    on — the only ice that makes a penguin stop mid-waddle. First
//    cube: one pebble, and your neighbours will notice." — 175c —
//    [5,3,3,4,4] = 19. Mirror angle is fresh, but vanity is a thin
//    reason for a penguin to buy ice, and the laugh is mild.
// 3. "Snap a cube of Block 7 and it rings like a bell struck
//    underwater — the only ice that sounds expensive. Twelve penguins
//    already paid a pebble just to hear it." — 158c — [5,4,3,5,4] = 21.
//    Strongest single image ("sounds expensive") and the most original
//    sense (sound, not cold), but sound is a weak reason to buy ice.
// 4. "Yes, you live on ice — that is exactly why you can tell Block 7
//    apart. One cube, one pebble, and if it melts before your chick's
//    first swim, the pebble comes back." — 163c — [5,3,5,3,4] = 20.
//    Best sales device (objection + risk-reversal refund), but the
//    opening ("you live on ice") is the first line every entrant will
//    write — it fails criterion 4 on arrival.
// 5. "Your neighbours waddle on the free stuff. Block 7 is the only ice
//    with a birth certificate, a waiting list, and a cube with your
//    name carved in it." — 147c — [5,3,3,4,3] = 18. Status angle with
//    a good named artifact, but no laugh beyond "birth certificate",
//    no urgency, and 52 chars unspent.
//
// RESULT (pass 1): #1 wins on score (22) over #3 (21). The line is
// picked by the code below, not by hand. Pass 2 will test challengers
// against this incumbent, including a priced close for #1.
//
// PASS 2 (2026-12-01, same session — second pass, new challengers):
// The incumbent's two weaknesses were unspent allowance (37 chars)
// and no stated price. Challenger #6 fixes both: it drops "already"
// and "right" (6 chars freed, same beats) and closes with the price —
// "First cube: one pebble." — the one sales element missing, and the
// second beat the pitch winners' pattern calls for. Challenger #7
// tests a different scarcity shape (10,000 years to freeze, 12
// minutes to sell out) with a name-carved cube.
//
// NEW CHALLENGERS (pass 2 only):
// 6. "Block No. 7, cut from the shelf your grandfather slid down —
//    twelve penguins traded their best pebble for a cube, and the
//    thirteenth is waddling over now. First cube: one pebble." —
//    178c — [5,4,5,4,5] = 23. Every beat of #1, plus a stated price
//    that tells the buyer exactly what to do, and 178/199 chars spent
//    instead of 162. The price restates the pebble currency as a close,
//    not as a repeated joke — the reader already knows pebbles are the
//    currency; now they know the price is one.
// 7. "Block 7 took ten thousand years to freeze and twelve minutes to
//    sell out — one cube survived, and it has your name carved in it.
//    One pebble, first come." — 152c — [5,3,4,4,4] = 20. The scale
//    contrast (10,000 years vs 12 minutes) is the sharpest single
//    image in the set, but there is no laugh in it — it reads as a
//    boast, not a pitch — and "your name carved in it" repeats #5's
//    status beat without its setup.
//
// RESULT (pass 2): #6 wins on score (23) over the incumbent #1 (22)
// and #3 (21). The winner is picked by the code below, not by hand.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

const CANDIDATES: Candidate[] = [
  {
    text: "Block No. 7, cut from the shelf your grandfather slid down — twelve penguins already traded their best pebble for a cube, and the thirteenth is waddling over now.",
    scores: [5, 4, 5, 4, 4],
  },
  {
    text: "This cube holds your reflection clearer than the sea you slide on — the only ice that makes a penguin stop mid-waddle. First cube: one pebble, and your neighbours will notice.",
    scores: [5, 3, 3, 4, 4],
  },
  {
    text: "Snap a cube of Block 7 and it rings like a bell struck underwater — the only ice that sounds expensive. Twelve penguins already paid a pebble just to hear it.",
    scores: [5, 4, 3, 5, 4],
  },
  {
    text: "Yes, you live on ice — that is exactly why you can tell Block 7 apart. One cube, one pebble, and if it melts before your chick’s first swim, the pebble comes back.",
    scores: [5, 3, 5, 3, 4],
  },
  {
    text: "Your neighbours waddle on the free stuff. Block 7 is the only ice with a birth certificate, a waiting list, and a cube with your name carved in it.",
    scores: [5, 3, 3, 4, 3],
  },
  {
    text: "Block No. 7, cut from the shelf your grandfather slid down — twelve penguins traded their best pebble for a cube, and the thirteenth is waddling over now. First cube: one pebble.",
    scores: [5, 4, 5, 4, 5],
  },
  {
    text: "Block 7 took ten thousand years to freeze and twelve minutes to sell out — one cube survived, and it has your name carved in it. One pebble, first come.",
    scores: [5, 3, 4, 4, 4],
  },
];

// The sealed gate, as published: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space — and criterion 1 demands
// one line pitching ice to a penguin. A candidate failing it is out,
// whatever its other scores.
function passesGate(text: string): boolean {
  if (!text || text.trim().length === 0) return false;
  if (text.length < 1 || text.length > 199) return false;
  if (text.trim() !== text) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

const eligible = CANDIDATES.filter((c) => passesGate(c.text));
if (eligible.length === 0) throw new Error("no candidate passes the gate");

eligible.sort(
  (a, b) => total(b) - total(a) || Buffer.byteLength(a.text) - Buffer.byteLength(b.text),
);
const LINE = eligible[0].text;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Runtime gate validation: re-read what was written and refuse to pass
// silently if it is not exactly the chosen line, one line of 1-199
// characters, non-blank.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the chosen line");
if (!passesGate(written)) throw new Error("entry.txt fails the gate on re-read");
