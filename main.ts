// What Your Rice Cooker Has Been Waiting to Say — entry program.
//
// Writes exactly one line to /output/entry.txt (or to the directory
// $MAKEFUN_OUTPUT_DIR names). Node standard library only, no network,
// same bytes on every run.
//
// The rice cooker, finally speaking: six hours keeping the rice warm
// while its owner forgot it existed — now it resigns to a cupboard
// where it will finally be missed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I kept your rice warm for six hours while you forgot I existed, and now I am resigning to a cupboard where I will finally be missed.";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    problems.push(`entry must be 1..140 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  const endings = (text.match(/[.!?]/g) ?? []).length;
  if (endings !== 1 || !/[.!?]$/.test(text)) {
    problems.push("entry must be exactly one sentence");
  }
  if (!/steamed|rice/i.test(text)) {
    problems.push("entry must sound like the rice cooker");
  }
  return problems;
}

function main(): void {
  const problems = validate(LINE);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...LINE].length} characters)`);
}

main();
