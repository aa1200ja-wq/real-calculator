import { PHRASES } from "../phrases/phrase-registry.js";

function hasRequiredMetrics(phrase, result) {
  return phrase.requiredMetrics.every((key) => {
    const value = result.metrics[key];
    return value !== null && value !== undefined && Number.isFinite(value);
  });
}

function hasRequiredComparisons(phrase, comparisons) {
  const types = new Set(comparisons.map((item) => item.type));
  return phrase.requiredComparisons.every((type) => types.has(type));
}

function flagsMatch(phrase, flags) {
  if (!phrase.flagsAll.every((flag) => flags.has(flag))) return false;
  if (phrase.flagsAny.length > 0 && !phrase.flagsAny.some((flag) => flags.has(flag))) return false;
  return phrase.flagsNone.every((flag) => !flags.has(flag));
}

function scopeMatches(phrase, result) {
  const scenarioMatches = phrase.scenarioIds.includes("*")
    || phrase.scenarioIds.includes(result.scenarioId);
  if (!scenarioMatches) return false;

  if (phrase.scope === "category") {
    return phrase.categories.includes(result.category);
  }

  return phrase.categories.includes("*") || phrase.categories.includes(result.category);
}

function interpolate(template, context) {
  return template.replace(/\{([a-zA-Z0-9]+)\}/g, (_, key) => context[key] ?? "—");
}

function chooseRandom(items, random) {
  if (items.length === 0) return null;
  const highestPriority = Math.max(...items.map((item) => item.priority ?? 1));
  const prioritized = items.filter((item) => (item.priority ?? 1) === highestPriority);
  return prioritized[Math.floor(random() * prioritized.length) % prioritized.length];
}

function filterCandidates({
  stage,
  result,
  level,
  tone,
  flags,
  comparisons,
  excludedIds,
  excludedGroups,
  scopes
}) {
  return PHRASES.filter((phrase) => (
    phrase.stage === stage
    && scopes.includes(phrase.scope)
    && scopeMatches(phrase, result)
    && phrase.levels.includes(level)
    && phrase.tones.includes(tone)
    && hasRequiredMetrics(phrase, result)
    && hasRequiredComparisons(phrase, comparisons)
    && flagsMatch(phrase, flags)
    && !excludedIds.has(phrase.id)
    && !excludedGroups.has(phrase.semanticGroup)
  ));
}

function selectByScope(options, random) {
  for (const scope of options.scopePriority) {
    const candidates = filterCandidates({ ...options, scopes: [scope] });
    const picked = chooseRandom(candidates, random);
    if (picked) return picked;
  }
  return null;
}

function selectWithFallback(options, random) {
  const strict = selectByScope(options, random);
  if (strict) return strict;

  const allowRecentGroups = selectByScope({
    ...options,
    excludedGroups: new Set()
  }, random);
  if (allowRecentGroups) return allowRecentGroups;

  return selectByScope({
    ...options,
    excludedIds: new Set(),
    excludedGroups: new Set()
  }, random);
}

export function selectRealityPhrases({
  result,
  level,
  tone,
  flags,
  comparisons,
  context,
  history,
  random = Math.random
}) {
  const selected = [];
  const excludedIds = new Set(history.ids ?? []);
  const excludedGroups = new Set(history.groups ?? []);
  const preferred = result.scenarioId === "habit"
    ? ["category", "common"]
    : ["scenario", "common"];

  const pick = (stage, scopePriority = preferred) => {
    const phrase = selectWithFallback({
      stage,
      result,
      level,
      tone,
      flags,
      comparisons,
      excludedIds,
      excludedGroups,
      scopePriority
    }, random);
    if (!phrase) return null;
    excludedIds.add(phrase.id);
    excludedGroups.add(phrase.semanticGroup);
    selected.push(phrase);
    return { ...phrase, renderedText: interpolate(phrase.text, context) };
  };

  const reframe = pick("reframe");
  const questionOne = pick("question");
  const questionTwo = pick("question", ["common", ...preferred]);
  const ending = pick("ending");

  return {
    reframe,
    questions: [questionOne, questionTwo, ending].filter(Boolean),
    selected
  };
}
