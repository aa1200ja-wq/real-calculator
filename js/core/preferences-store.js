import { DEFAULT_REFERENCE_VALUES } from "../data/reference-values.js";

const STORAGE_KEY = "real-calculator-preferences-v1";
const VALID_TONES = new Set(["mild", "medium", "sharp"]);
let memoryPreferences = createDefaults();

function cloneReferences(source) {
  return Object.fromEntries(
    Object.entries(source).map(([key, item]) => [key, { ...item }])
  );
}

function createDefaults() {
  return {
    tone: "medium",
    references: cloneReferences(DEFAULT_REFERENCE_VALUES)
  };
}

function sanitizePreferences(value) {
  const defaults = createDefaults();
  const references = { ...defaults.references };

  Object.entries(value?.references ?? {}).forEach(([key, item]) => {
    if (!references[key]) return;
    const numericValue = Number(item?.value);
    if (!Number.isFinite(numericValue) || numericValue <= 0) return;
    references[key] = { ...references[key], value: numericValue };
  });

  return {
    tone: VALID_TONES.has(value?.tone) ? value.tone : defaults.tone,
    references
  };
}

function readStorage() {
  try {
    if (typeof localStorage === "undefined") return memoryPreferences;
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizePreferences(JSON.parse(raw)) : memoryPreferences;
  } catch {
    return memoryPreferences;
  }
}

function writeStorage(value) {
  memoryPreferences = sanitizePreferences(value);
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryPreferences));
    }
  } catch {
    // 儲存不可用時，仍保留本次工作階段設定。
  }
  return getPreferences();
}

export function getPreferences() {
  const preferences = sanitizePreferences(readStorage());
  return {
    tone: preferences.tone,
    references: cloneReferences(preferences.references)
  };
}

export function setTone(tone) {
  const current = getPreferences();
  return writeStorage({ ...current, tone });
}

export function setReferenceValue(key, value) {
  const current = getPreferences();
  if (!current.references[key]) return current;
  return writeStorage({
    ...current,
    references: {
      ...current.references,
      [key]: { ...current.references[key], value: Number(value) }
    }
  });
}

export function resetReferenceValues() {
  const current = getPreferences();
  return writeStorage({ ...current, references: cloneReferences(DEFAULT_REFERENCE_VALUES) });
}

export function resetPreferences() {
  memoryPreferences = createDefaults();
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 清除失敗時仍重設本次工作階段。
  }
  return getPreferences();
}
