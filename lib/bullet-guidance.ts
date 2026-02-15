const ACTION_VERB_ROOTS = [
  "build", "develop", "design", "implement", "lead", "led", "improve",
  "create", "optimize", "automate",
];

const NUMBER_PATTERN = /\d|%|\bk\b|K\b|million|M\b|thousand/i;

function startsWithActionVerb(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return true;
  const firstWord = trimmed.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/, "") ?? "";
  return ACTION_VERB_ROOTS.some((v) => firstWord === v || firstWord.startsWith(v));
}

function hasNumericIndicator(line: string): boolean {
  return NUMBER_PATTERN.test(line);
}

export type BulletSuggestion = {
  lineIndex: number;
  line: string;
  needsActionVerb: boolean;
  needsNumber: boolean;
};

export function getBulletSuggestions(detailsText: string): BulletSuggestion[] {
  const lines = (detailsText ?? "")
    .split(/\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  return lines.map((line, i) => ({
    lineIndex: i + 1,
    line,
    needsActionVerb: !startsWithActionVerb(line),
    needsNumber: !hasNumericIndicator(line),
  }));
}

export function getBulletSuggestionsForDisplay(detailsText: string): BulletSuggestion[] {
  return getBulletSuggestions(detailsText).filter(
    (s) => s.needsActionVerb || s.needsNumber
  );
}
