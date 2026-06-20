const STORAGE_KEY = "real-calculator-phrase-history-v1";
const MAX_RECENT_IDS = 60;
const MAX_RECENT_GROUPS = 24;
let memoryHistory = { ids: [], groups: [] };

function normalizeHistory(value) {
  return {
    ids: Array.isArray(value?.ids) ? value.ids.slice(-MAX_RECENT_IDS) : [],
    groups: Array.isArray(value?.groups) ? value.groups.slice(-MAX_RECENT_GROUPS) : []
  };
}

function readStorage() {
  try {
    if (typeof localStorage === "undefined") return memoryHistory;
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeHistory(JSON.parse(raw)) : memoryHistory;
  } catch {
    return memoryHistory;
  }
}

function writeStorage(history) {
  memoryHistory = normalizeHistory(history);
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryHistory));
    }
  } catch {
    // 隱私模式或儲存空間不可用時，維持記憶體備援。
  }
}

export function getPhraseHistory() {
  return normalizeHistory(readStorage());
}

export function rememberPhrases(phrases) {
  const history = readStorage();
  const ids = phrases.map((phrase) => phrase.id);
  const groups = phrases.map((phrase) => phrase.semanticGroup);
  writeStorage({
    ids: [...history.ids, ...ids].slice(-MAX_RECENT_IDS),
    groups: [...history.groups, ...groups].slice(-MAX_RECENT_GROUPS)
  });
}

export function clearPhraseHistory() {
  memoryHistory = { ids: [], groups: [] };
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 無法清除瀏覽器儲存時，至少清除本次記憶體資料。
  }
}

export function createMemoryHistory(initial = {}) {
  let history = normalizeHistory(initial);
  return {
    get() {
      return normalizeHistory(history);
    },
    remember(phrases) {
      history = normalizeHistory({
        ids: [...history.ids, ...phrases.map((phrase) => phrase.id)],
        groups: [...history.groups, ...phrases.map((phrase) => phrase.semanticGroup)]
      });
    },
    clear() {
      history = { ids: [], groups: [] };
    }
  };
}
