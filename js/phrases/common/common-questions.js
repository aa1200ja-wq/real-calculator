import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const commonQuestions = buildPhraseSet({
  idPrefix: "common-question",
  stage: "question",
  scope: "common",
  levels: [
    1,
    2,
    3,
    4,
    5
],
  semanticPrefix: "common-question",
  openings: [
    "如果現在要你重新做一次決定，",
    "如果把長期結果直接放到你面前，",
    "如果不能再忽略這個差距，",
    "如果未來的你也要照單全收，",
    "如果同樣的狀態維持五年，",
    "如果把這個數字換成你最在意的目標，",
    "如果今天不是情緒在替你做決定，",
    "如果你不能再假裝沒看見，",
    "如果現在要你替這個選擇簽名，",
    "如果這次不再用習慣當理由，",
    "如果沒有「先這樣」可以拖，",
    "如果把所有代價一次看完，"
],
  closings: [
    "你還會說它沒多少嗎？",
    "你還會這麼快做出同一個選擇嗎？",
    "你真的願意接受這個交換嗎？",
    "你會不會突然想多看一眼？",
    "你還覺得這只是小事嗎？",
    "你會不會改口說先等等？",
    "你願意讓它繼續自動發生嗎？",
    "你還會把它當成不用思考的事嗎？",
    "你會選擇同一個答案嗎？",
    "你真的覺得這樣最合適嗎？"
]
});
