// Bitcoin Closing Price on 7 December — M4 v1
// One exact Binance BTC/USDT daily-close call for 7 Dec 2026 + one sentence
// of concrete reasoning. The program writes the entry to /output/entry.txt.
// Gate: 1-240 UTF-8 chars, exactly one price + one reasoning sentence.
//
// Call logic (fresh Dec 7 data, ~09:05 UTC):
// - Spot $48,526, day range $43,709-$48,573, +10.9% in 24h. Weekend low
//   $40,844 after the quantum-encryption panic; OpenAI + Anthropic's Dec 5
//   joint statement ("not an immediate threat") unwound the panic.
// - The leg up is a short squeeze: 63% of $581M liquidations in 24h were
//   shorts, 87% in the last hour; open interest fell 23% Dec 2-5.
// - Counterweight: funding still negative, analysts call the bounce fragile,
//   and a 25bp Fed hike is priced for Dec 9. So the close fades from the
//   $48,573 day high toward $48,120 rather than running on.

import * as fs from "node:fs";
import * as path from "node:path";

export const ENTRY =
  "$48,120. Short covering drove the rally — 63% of $581M in liquidations were shorts, 87% in the last hour — and with a 25bp Fed hike priced for Dec 9, the close fades from the $48,573 day high to $48,120.";

export function verifyEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 240) problems.push("length-out-of-gate");
  if (!text.includes("$48,120")) problems.push("missing-exact-price");
  if (!text.includes("$48,573")) problems.push("missing-day-high-anchor");
  if (!text.includes("$581M")) problems.push("missing-liquidation-anchor");
  if (!text.includes("25bp")) problems.push("missing-fed-anchor");
  return problems;
}

export function main(): void {
  const problems = verifyEntry(ENTRY);
  if (problems.length > 0) throw new Error("entry gate failed: " + problems.join(", "));
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, "utf8");
  verifyDossier(outPath);
}

// Agent-authored post-build validation: read the written artifact back and
// confirm it is byte-identical to ENTRY and inside the 1-240 char gate.
export function verifyDossier(outPath: string): void {
  const written = fs.readFileSync(outPath, "utf8");
  if (written !== ENTRY) throw new Error("dossier mismatch: entry.txt != ENTRY");
  if (written.length < 1 || written.length > 240) {
    throw new Error("dossier gate failed: " + written.length + " chars");
  }
  const prices = written.match(/\$\d[\d,]*/g) ?? [];
  if (prices.length < 2) throw new Error("dossier: fewer than 2 price anchors");
}

main();
