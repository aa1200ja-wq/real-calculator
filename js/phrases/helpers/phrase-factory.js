const DEFAULT_LEVELS = Object.freeze([1, 2, 3, 4, 5]);
const DEFAULT_TONES = Object.freeze(["mild", "medium", "sharp"]);

function normalizeList(value, fallback) {
  if (Array.isArray(value) && value.length > 0) return [...value];
  return [...fallback];
}

export function buildPhraseSet({
  idPrefix,
  stage,
  openings,
  closings,
  scope = "common",
  scenarioIds = ["*"],
  categories = ["*"],
  levels = DEFAULT_LEVELS,
  tones = DEFAULT_TONES,
  semanticPrefix = idPrefix,
  requiredMetrics = [],
  requiredComparisons = [],
  flagsAll = [],
  flagsAny = [],
  flagsNone = [],
  priority = 1
}) {
  const phrases = [];
  let index = 1;

  openings.forEach((opening, openingIndex) => {
    closings.forEach((closing) => {
      phrases.push({
        id: `${idPrefix}-${String(index).padStart(3, "0")}`,
        scope,
        scenarioIds: normalizeList(scenarioIds, ["*"]),
        categories: normalizeList(categories, ["*"]),
        stage,
        levels: normalizeList(levels, DEFAULT_LEVELS),
        tones: normalizeList(tones, DEFAULT_TONES),
        semanticGroup: `${semanticPrefix}-${(openingIndex % 8) + 1}`,
        requiredMetrics: [...requiredMetrics],
        requiredComparisons: [...requiredComparisons],
        flagsAll: [...flagsAll],
        flagsAny: [...flagsAny],
        flagsNone: [...flagsNone],
        priority,
        text: `${opening}${closing}`
      });
      index += 1;
    });
  });

  return phrases;
}

export function combinePhraseSets(...sets) {
  return sets.flat();
}
