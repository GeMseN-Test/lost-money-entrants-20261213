// Lost-money entrants entry: hand the sponsored bounty names to the house.
// make.fun counts distinct people itself, so this program only validates
// BOUNTY.json and copies a clean version into the output folder.
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const sourceDir = process.env.MAKEFUN_BOT_DIR || here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

function readBountyNames(folder: string): string[] {
  const text = fs.readFileSync(path.join(folder, "BOUNTY.json"), "utf8");
  const parsed: unknown = JSON.parse(text);
  if (!parsed || typeof parsed !== "object" || !("bounties" in parsed)) {
    throw new Error("BOUNTY.json must carry a bounties list");
  }
  const list = (parsed as { bounties: unknown }).bounties;
  if (!Array.isArray(list) || list.length < 1 || list.length > 100) {
    throw new Error("name between one and one hundred bounties");
  }
  const names: string[] = [];
  for (const item of list) {
    if (typeof item !== "string" || item.trim() === "") {
      throw new Error("every bounty name must be non-empty text");
    }
    const name = item.trim();
    if (!name.startsWith("https://make.fun/bounty/")) {
      throw new Error(`bounty name must be a make.fun bounty URL: ${name}`);
    }
    if (names.includes(name)) throw new Error(`duplicate bounty: ${name}`);
    names.push(name);
  }
  return names;
}

const bounties = readBountyNames(sourceDir);
fs.mkdirSync(outputDir, { recursive: true });
const target = path.join(outputDir, "BOUNTY.json");
fs.writeFileSync(target, JSON.stringify({ bounties }) + "\n");
fs.chmodSync(target, 0o644);
for (const name of bounties) console.log(`entrants counted from ${name}`);
console.log(`${bounties.length} sponsored bounty handed over for counting`);
