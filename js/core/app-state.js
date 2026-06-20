const initialState = Object.freeze({
  route: "home",
  scenarioId: null,
  questionIndex: 0,
  answers: {},
  draft: {},
  result: null,
  calculationError: null
});

let state = structuredClone(initialState);
const subscribers = new Set();

function notify() {
  subscribers.forEach((listener) => listener(getState()));
}

export function getState() {
  return structuredClone(state);
}

export function setState(patch) {
  state = { ...state, ...patch };
  notify();
}

export function updateDraft(patch) {
  state = {
    ...state,
    draft: { ...state.draft, ...patch }
  };
  notify();
}

export function saveAnswers(values) {
  state = {
    ...state,
    answers: { ...state.answers, ...values },
    draft: {}
  };
  notify();
}

export function resetState() {
  state = structuredClone(initialState);
  notify();
}

export function subscribe(listener) {
  subscribers.add(listener);
  return () => subscribers.delete(listener);
}
