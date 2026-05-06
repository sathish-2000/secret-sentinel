import { PATTERNS, SecretPattern } from "./patterns";

export interface ScanMatch {
  patternName: string;
  line: number;
  startChar: number;
  endChar: number;
  matchedText: string;
}

export function shannonEntropy(str: string): number {
  const freq: Record<string, number> = {};
  for (const ch of str) {
    freq[ch] = (freq[ch] ?? 0) + 1;
  }
  const len = str.length;
  let entropy = 0;
  for (const count of Object.values(freq)) {
    const p = count / len;
    entropy -= p * Math.log2(p);
  }
  return entropy;
}

const ENTROPY_THRESHOLD = 3.5;
const IGNORE_COMMENT = "sentinel-ignore";

export function scanLine(
  lineText: string,
  lineIndex: number
): ScanMatch[] {
  if (lineText.includes(IGNORE_COMMENT)) {
    return [];
  }

  const matches: ScanMatch[] = [];

  for (const pattern of PATTERNS) {
    const re = new RegExp(pattern.regex.source, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(lineText)) !== null) {
      const matched = m[0];
      if (shannonEntropy(matched) < ENTROPY_THRESHOLD) {
        continue;
      }
      matches.push({
        patternName: pattern.name,
        line: lineIndex,
        startChar: m.index,
        endChar: m.index + matched.length,
        matchedText: matched,
      });
    }
  }

  return matches;
}

export function scanDocument(text: string): ScanMatch[] {
  const lines = text.split("\n");
  const results: ScanMatch[] = [];
  for (let i = 0; i < lines.length; i++) {
    results.push(...scanLine(lines[i], i));
  }
  return results;
}
