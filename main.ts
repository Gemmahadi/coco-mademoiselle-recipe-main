// Coco Mademoiselle copycat perfume recipe.
// The recipe works because it builds base first, heart second and
// the volatile orange-bergamot top last, so a beginner can follow
// the public notes in order and blotter-test before any skin use.
import { mkdirSync, writeFileSync } from "node:fs";

const layers = [
  "In 10 mL perfumer's alcohol add drops:",
  "2 patchouli, 1 vetiver, 1 vanilla, 2 white musk;",
  "2 May rose, 1 jasmine, 1 lychee;",
  "3 sweet orange, 1 bergamot FCF.",
  "Swirl; blotter-test after 1 h.",
];

const ENTRY = layers.join(" ");

// Revised pass: guard the published gate (UTF-8 text, 1-800
// characters, not only white space) and check every public note
// is named, so a later edit cannot silently drop one.
const notes = [
  "sweet orange", "bergamot", "May rose", "jasmine", "lychee",
  "patchouli", "vetiver", "vanilla", "white musk",
];
const missing = notes.filter((note) => !ENTRY.includes(note));
if (ENTRY.trim().length === 0 || ENTRY.length > 800 || missing.length > 0) {
  throw new Error(
    `entry must be 1-800 chars naming every note; got ${ENTRY.length} chars, missing ${missing.join(", ")}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
