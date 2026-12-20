// Magic bytes checks for media types (typescript, single file, no dependencies)
import { readFileSync } from "node:fs";

export interface Finding {
  line: number;
  message: string;
}

/** Split `type hexbytes` into its parts; the hex part may contain spaces between bytes. */
export function parseLine(text: string): { type: string; hex: string } | undefined {
  const m = /^(\S+\/\S+)\s+(.+)$/.exec(text.trim());
  return m ? { type: m[1], hex: m[2].replace(/\s+/g, "").toLowerCase() } : undefined;
}

export function check(text: string): Finding[] {
  const findings: Finding[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) return;
    const parsed = parseLine(line);
    if (!parsed) findings.push({ line: i + 1, message: "expected `type/subtype hexbytes`" });
    else if (!/^([0-9a-f]{2})+$/.test(parsed.hex)) {
      findings.push({ line: i + 1, message: `bytes are not whole hex pairs: ${parsed.hex}` });
    }
  });
  return findings;
}

export function run(args: string[]): number {
  const source = args[0];
  if (source === undefined) {
    console.error("xakov: no input file given");
    return 2;
  }
  let text: string;
  try {
    text = readFileSync(source === "-" ? 0 : source, "utf8");
  } catch {
    console.error(`xakov: cannot read ${source}`);
    return 2;
  }
  const findings = check(text);
  for (const f of findings) console.log(`${source}:${f.line}: ${f.message}`);
  return findings.length > 0 ? 1 : 0;
}
