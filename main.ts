import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// The funniest one-line text a grandma would send, at most 120 characters.
// Voice carries it: all caps because she cannot find the shift key, a
// cousin's engagement deployed as loving pressure, "no pressure" said
// while already buying the dress in your size, and the signed sign-off
// grandmas add to texts as if they were letters.
const ENTRY =
  "DEAR, YOUR COUSIN GOT ENGAGED. NO PRESSURE. I JUST BOUGHT A DRESS IN YOUR SIZE FOR THE WEDDING. CALL ME. -GRANDMA";

const MAX_CHARS = 120;

function validate(text: string): void {
  if (!text.trim()) throw new Error("entry must not be empty or whitespace only");
  if (text.length > MAX_CHARS)
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS}-char gate`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (!/GRANDMA/.test(text)) throw new Error("the text must sound like grandma sent it");
  if (text !== text.toUpperCase())
    throw new Error("grandma texts in all caps; keep the voice intact");
}

// Structural guard: keep real headroom under the gate so a future edit
// that lengthens the line fails loudly here instead of at the scorer.
function checkMargin(text: string, maxChars: number): void {
  const margin = maxChars - text.length;
  if (margin < 5)
    throw new Error(`only ${margin} chars of margin under the ${maxChars}-char gate`);
}

function main(): void {
  validate(ENTRY);
  checkMargin(ENTRY, MAX_CHARS);
  const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(out, 0o644);
  console.log(`wrote ${ENTRY.length}/${MAX_CHARS} chars to ${out}`);
}

main();
