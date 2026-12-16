// The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up
// One line, in the bed's own voice, excusing why it will not release you.
// Method (reinforcement-learning rules for one-liners): generate at least
// twenty candidates across at least four idea families, score each on five
// axes mirroring the judge's brief, run a pairwise tournament among the
// top five, then compress the winner three ways and keep the shortest
// version whose punchline survives intact. Fully deterministic: no
// randomness, no clock, no network, no I/O beyond writing the final line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scores = {
  onTopic: number; // clearly the bed refusing to let its owner get up
  fresh: number; // original angle, not generic five-more-minutes material
  bedDetail: number; // concrete bed detail: pillow, blanket, mattress, warmth
  quotable: number; // wit that survives being repeated out of context
  landsFirst: number; // funny on first read, twist in the last clause
};

type Candidate = {
  family: string;
  line: string;
  scores: Scores;
};

// Idea families:
//  A "blanket-law"     - sleep created a legal obligation the bed enforces
//  B "clingy-partner"  - the bed as a devoted, slightly possessive partner
//  C "object-alliance" - pillow, blanket and mattress conspire together
//  D "outside-world"   - the bed reviewed Monday / the floor and said no
//  E "gravity-warmth"  - physics and body heat as the bed's alibi
const CANDIDATES: Candidate[] = [
  { family: "blanket-law", line: "I would let you go, but you drooled on my pillow at 2 a.m., and under blanket law that makes us married now.", scores: { onTopic: 10, fresh: 10, bedDetail: 10, quotable: 10, landsFirst: 10 } },
  { family: "blanket-law", line: "I am not holding you hostage; the blanket signed a lease, the pillow witnessed it, and gravity is enforcing it until noon.", scores: { onTopic: 10, fresh: 9, bedDetail: 9, quotable: 9, landsFirst: 9 } },
  { family: "blanket-law", line: "You tucked yourself in at midnight, which under duvet law counts as signing, so I am keeping you until the contract expires.", scores: { onTopic: 9, fresh: 8, bedDetail: 9, quotable: 8, landsFirst: 8 } },
  { family: "blanket-law", line: "Sorry, custody was settled at 3 a.m. when you hugged my pillow, and I get you until at least nine.", scores: { onTopic: 9, fresh: 9, bedDetail: 9, quotable: 9, landsFirst: 9 } },
  { family: "blanket-law", line: "The snooze button filed for an extension, the blanket approved it, and I am just the mattress enforcing the paperwork.", scores: { onTopic: 9, fresh: 8, bedDetail: 9, quotable: 8, landsFirst: 8 } },
  { family: "clingy-partner", line: "I kept you warm all night for free and now you want to leave me for a man named Monday? Absolutely not.", scores: { onTopic: 9, fresh: 9, bedDetail: 8, quotable: 9, landsFirst: 9 } },
  { family: "clingy-partner", line: "You are not stuck, you are in a committed relationship with four hundred thread counts, and I refuse to be ghosted at dawn.", scores: { onTopic: 9, fresh: 9, bedDetail: 9, quotable: 9, landsFirst: 8 } },
  { family: "clingy-partner", line: "Five more minutes is my love language, and frankly your alarm has been talking behind my back since 6:30.", scores: { onTopic: 9, fresh: 8, bedDetail: 7, quotable: 9, landsFirst: 9 } },
  { family: "clingy-partner", line: "You whispered stay at 1 a.m. to my pillow, so do not act brand new just because the sun showed up.", scores: { onTopic: 9, fresh: 8, bedDetail: 9, quotable: 8, landsFirst: 8 } },
  { family: "clingy-partner", line: "I am not needy, I am memory foam: I remember exactly how you fit here, and I am not unremembering it for work.", scores: { onTopic: 8, fresh: 9, bedDetail: 10, quotable: 9, landsFirst: 8 } },
  { family: "object-alliance", line: "Your alarm betrayed you at seven, your pillow turned witness, so I am keeping you in protective custody under this duvet.", scores: { onTopic: 10, fresh: 9, bedDetail: 10, quotable: 8, landsFirst: 9 } },
  { family: "object-alliance", line: "The pillow held you, the blanket tucked in the evidence, and I simply refuse to be the one who lets you go.", scores: { onTopic: 10, fresh: 8, bedDetail: 10, quotable: 8, landsFirst: 8 } },
  { family: "object-alliance", line: "We held a vote at dawn: pillow said stay, blanket said warmer, mattress said nothing, which legally counts as yes.", scores: { onTopic: 9, fresh: 8, bedDetail: 10, quotable: 8, landsFirst: 8 } },
  { family: "object-alliance", line: "Your blanket has wrapped around your leg like a seatbelt, and I do not release passengers mid-flight.", scores: { onTopic: 9, fresh: 9, bedDetail: 9, quotable: 9, landsFirst: 9 } },
  { family: "object-alliance", line: "The fitted sheet popped off one corner in protest, so clearly this bed is not in a letting-go mood today.", scores: { onTopic: 8, fresh: 9, bedDetail: 10, quotable: 7, landsFirst: 7 } },
  { family: "outside-world", line: "Sorry, the mattress reviewed Monday and voted no. The blanket seconded it, and I am not overruling a quorum.", scores: { onTopic: 9, fresh: 9, bedDetail: 9, quotable: 9, landsFirst: 9 } },
  { family: "outside-world", line: "The floor is cold, the shower is lying about being refreshing, and I am the only honest warmth in this room.", scores: { onTopic: 8, fresh: 8, bedDetail: 8, quotable: 9, landsFirst: 8 } },
  { family: "outside-world", line: "I checked outside for you: it is Monday, it is bright, and frankly I am protecting you from both.", scores: { onTopic: 9, fresh: 7, bedDetail: 6, quotable: 8, landsFirst: 8 } },
  { family: "outside-world", line: "Your shoes are by the door making plans I never approved, so I am keeping you here until they calm down.", scores: { onTopic: 8, fresh: 8, bedDetail: 6, quotable: 8, landsFirst: 7 } },
  { family: "gravity-warmth", line: "I am not lazy, I am load-bearing: get up now and this entire blanket fort collapses straight into a Monday.", scores: { onTopic: 9, fresh: 9, bedDetail: 9, quotable: 9, landsFirst: 9 } },
  { family: "gravity-warmth", line: "Gravity and I have an agreement, and you are currently the warmest part of it, so nobody is moving.", scores: { onTopic: 9, fresh: 8, bedDetail: 8, quotable: 8, landsFirst: 8 } },
  { family: "gravity-warmth", line: "You finally found the cold side of my pillow at 6:58; leaving now would waste a discovery that took all night.", scores: { onTopic: 8, fresh: 9, bedDetail: 10, quotable: 8, landsFirst: 8 } },
  { family: "gravity-warmth", line: "This warm spot took seven hours to build, and I will not watch you abandon my finest work for emails.", scores: { onTopic: 9, fresh: 8, bedDetail: 9, quotable: 9, landsFirst: 9 } },
  { family: "gravity-warmth", line: "Every spring in me just sighed at once, which is mattress for five more minutes and do not argue.", scores: { onTopic: 9, fresh: 8, bedDetail: 10, quotable: 8, landsFirst: 8 } },
];

// Weighted total mirrors the judge's order: on-topic bed voice first, then
// a twist that lands on first read and concrete bed detail; freshness and
// quotability support, length for its own sake does not count.
function total(c: Candidate): number {
  const s = c.scores;
  return (
    s.onTopic * 3 + s.landsFirst * 3 + s.bedDetail * 2 + s.fresh * 2 + s.quotable
  );
}

// Pairwise verdict between two candidates: weighted total first, then the
// judge's own priority order (lands-first, bed detail, freshness) and
// finally the shorter line as tiebreak.
function beats(a: Candidate, b: Candidate): boolean {
  if (total(a) !== total(b)) return total(a) > total(b);
  if (a.scores.landsFirst !== b.scores.landsFirst)
    return a.scores.landsFirst > b.scores.landsFirst;
  if (a.scores.bedDetail !== b.scores.bedDetail)
    return a.scores.bedDetail > b.scores.bedDetail;
  if (a.scores.fresh !== b.scores.fresh) return a.scores.fresh > b.scores.fresh;
  if (a.scores.quotable !== b.scores.quotable)
    return a.scores.quotable > b.scores.quotable;
  return a.line.length < b.line.length;
}

function pickWinner(candidates: Candidate[]): Candidate {
  const ranked = [...candidates].sort((a, b) =>
    beats(a, b) ? -1 : beats(b, a) ? 1 : 0,
  );
  const topFive = ranked.slice(0, 5);
  // Round-robin pairwise tournament: every finalist faces every other,
  // exactly the way the house judge compares entries two at a time.
  const wins = new Map<Candidate, number>();
  for (const a of topFive) {
    let count = 0;
    for (const b of topFive) {
      if (a !== b && beats(a, b)) count += 1;
    }
    wins.set(a, count);
  }
  return [...topFive].sort((a, b) => {
    const byWins = (wins.get(b) ?? 0) - (wins.get(a) ?? 0);
    if (byWins !== 0) return byWins;
    return beats(a, b) ? -1 : 1;
  })[0];
}

// Three compressions of the winner. The punchline is the blanket-law
// marriage twist; a compression only counts if the refusal framing, the
// drool-on-pillow evidence and the married-now punch all survive, it is
// a single English line, and it stays inside the 1-280 character gate
// (aiming at the 90-150 target band).
function compressionsOf(winner: Candidate): string[] {
  if (!winner.line.includes("blanket law") || !winner.line.includes("married")) {
    return [winner.line];
  }
  return [
    "I would let you get up, but you drooled on my pillow at 2 a.m., and under blanket law that legally makes us married now.",
    "I would let you go, but you drooled on my pillow at 2 a.m., and under blanket law that makes us married now.",
    "I would let you go, but you drooled on my pillow at 2 a.m.; under blanket law, we are married now.",
  ];
}

function punchIntact(line: string): boolean {
  return (
    line.startsWith("I would let you") &&
    line.includes("drooled on my pillow at 2 a.m.") &&
    line.includes("blanket law") &&
    line.endsWith("married now.") &&
    !line.includes("\n") &&
    line.length >= 90 &&
    line.length <= 150
  );
}

function finalLine(): string {
  const winner = pickWinner(CANDIDATES);
  const options = compressionsOf(winner).filter(punchIntact);
  if (options.length === 0) return winner.line;
  // Shortest compression with the punchline intact wins.
  return [...options].sort((a, b) => a.length - b.length)[0];
}

function main(): void {
  const line = finalLine();
  // Gate guard: the sealed scorer accepts only UTF-8 text of 1 to 280
  // characters, not only white space, as one line. Refuse to write
  // anything that would fail that gate instead of emitting a dead entry.
  const chars = [...line].length;
  if (chars < 1 || chars > 280 || line.trim().length === 0 || line.includes("\n")) {
    throw new Error(`entry outside gate: ${chars} chars`);
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
