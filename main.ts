// What Your Rice Cooker Has Been Waiting to Say — entry program.
//
// This program writes a single line to /output/entry.txt, or to the
// directory named by MAKEFUN_OUTPUT_DIR. Only the Node standard
// library is used, there is no network, and the output is identical
// on every run.
//
// The line, spoken by the rice cooker at last: six hours keeping the
// rice warm while its owner forgot it existed — now it resigns to a
// cupboard where it will finally be missed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SAYING =
  "I kept your rice warm for six hours while you forgot I existed, and now I am resigning to a cupboard where I will finally be missed.";

function faultsIn(text: string): string[] {
  const faults: string[] = [];
  const total = [...text].length;
  if (total < 1) faults.push("the line must not be empty");
  if (total > 140) faults.push(`the line must fit 140 characters, not ${total}`);
  if (text.trim().length === 0) faults.push("the line must not be blank");
  if (text.includes("\n") || text.includes("\r")) {
    faults.push("the line must stay on one line");
  }
  const marks = (text.match(/[.!?]/g) ?? []).length;
  if (marks !== 1 || !/[.!?]$/.test(text)) {
    faults.push("the line must be exactly one sentence");
  }
  if (!/rice|steam|warm/i.test(text)) {
    faults.push("the line must sound like the rice cooker speaking");
  }
  return faults;
}

function emit(): void {
  const faults = faultsIn(SAYING);
  if (faults.length > 0) {
    throw new Error(`line rejected: ${faults.join("; ")}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(folder)) mkdirSync(folder, { recursive: true });
  const file = join(folder, "entry.txt");
  writeFileSync(file, SAYING, "utf8");
  // Verify the write by reading it back: the file must hold exactly
  // the line that was checked, or the program fails here instead of
  // handing a damaged entry to the judge.
  const stored = readFileSync(file, "utf8");
  if (stored !== SAYING) {
    throw new Error("entry.txt does not hold the checked line");
  }
  console.log(`wrote entry.txt (${[...SAYING].length} characters)`);
}

emit();
