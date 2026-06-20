import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const taxiReframes = buildPhraseSet({
  idPrefix: "habit-taxi-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "taxi"
],
  semanticPrefix: "habit-taxi-reframe",
  openings: [
    "把每趟計程車排成一列，",
    "把不想等車也放進年度帳單，",
    "把每次省下的幾十分鐘拉長一年，"
],
  closings: [
    "你買的不只是車程，還有不想等待的選擇。",
    "每次省下的時間都會留下價格。",
    "距離被縮短了，年度帳單沒有。",
    "原本的方便就會變成固定交通成本。"
]
});

export const taxiQuestions = buildPhraseSet({
  idPrefix: "habit-taxi-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "taxi"
],
  semanticPrefix: "habit-taxi-question",
  openings: [
    "如果全年車資一次跳表，",
    "如果每趟都要先問值不值得，",
    "如果改搭大眾運輸能多存一筆，"
],
  closings: [
    "你還會覺得每次都還好嗎？",
    "你真的每趟都在趕時間嗎？",
    "你是在買時間，還是在買不想等？",
    "你願意繼續用同樣速度嗎？"
]
});

export const taxiEndings = buildPhraseSet({
  idPrefix: "habit-taxi-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "taxi"
],
  semanticPrefix: "habit-taxi-ending",
  openings: [
    "時間有價，",
    "計程車很方便，"
],
  closings: [
    "但每一趟都值得嗎？",
    "你接受一年總額嗎？",
    "你願意為方便付這麼多嗎？"
]
});
