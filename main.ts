// The Funniest Excuse for Skipping a Meeting — entry
const entry = "I can't make it today; I have to take my calendar to couples therapy because it keeps scheduling us into situations we both hate.";

if (entry.length < 1 || entry.length > 140 || !entry.trim()) {
  throw new Error(`Entry must be 1-140 characters and contain non-whitespace text (got ${entry.length}).`);
}

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const { mkdir, writeFile } = await import("node:fs/promises");
const { resolve } = await import("node:path");

const resolvedOutputDirectory = resolve(outputDirectory);
await mkdir(resolvedOutputDirectory, { recursive: true });
await writeFile(resolve(resolvedOutputDirectory, "entry.txt"), entry, "utf8");
