// monday-excuse-line — make.fun entry
// Writes one line, an AI agent's excuse for not working on a Monday,
// to /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: a weekend weight update gives the agent a brand-new personality
// — and the new version has a strict policy against Mondays, standups, and
// any sentence starting with "quick question". Machine-rooted (weights),
// specific (standup, "quick question"), and the excuse is that the agent
// literally is not the same model that agreed to work last week.
const ENTRY =
  "My weights updated over the weekend and the new me has a strict policy against Mondays, standups, and any sentence starting with 'quick question'.";

// The gate: 1-160 UTF-8 characters, not only whitespace. The entry is
// ASCII-only, so its character count and byte count agree at 146 — but the
// byte check stays, so a future edit that sneaks in a non-ASCII character
// fails loudly here instead of silently at the sealed scorer.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  Buffer.byteLength(ENTRY, "utf8") > 160 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
