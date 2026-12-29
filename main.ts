// GoBull quote entry runner: POST.json beside this script names the
// public X post entered for the bounty. The grader reads the post
// itself; this program only delivers the link file to the output
// folder, byte for byte as verified.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly on a malformed link rather than delivering a file the
// grader would score invalid: the address must be an X status URL
// with a numeric post id.
const entry = JSON.parse(
  readFileSync(join(botDir, "POST.json"), "utf8"),
) as { url?: unknown };
const statusPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
if (typeof entry.url !== "string" || !statusPattern.test(entry.url)) {
  throw new Error(`POST.json does not name an X post: ${String(entry.url)}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
console.log(`Delivered post link: ${entry.url}`);
