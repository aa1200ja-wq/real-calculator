import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const convenienceReframes = buildPhraseSet({
  idPrefix: "habit-convenience-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "convenience"
],
  semanticPrefix: "habit-convenience-reframe",
  openings: [
    "把每次便利商店消費排成一列，",
    "把每次順手拿也放進年度帳單，",
    "把「就幾十塊」拉長一年，"
],
  closings: [
    "便利會留下價格，順手也會留下紀錄。",
    "每個小東西最後都會在年度帳單集合。",
    "原本的方便會慢慢變成固定支出。",
    "幾十塊不大，但重複很多次就很有存在感。"
]
});

export const convenienceQuestions = buildPhraseSet({
  idPrefix: "habit-convenience-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "convenience"
],
  semanticPrefix: "habit-convenience-question",
  openings: [
    "如果全年便利商店一次結帳，",
    "如果每次進門都只買原本要的，",
    "如果少掉一半順手消費，"
],
  closings: [
    "你還會覺得只是幾十塊嗎？",
    "你真的會少花很多嗎？",
    "你是在買需要，還是在買順手？",
    "你願意把省下的錢留給別的目標嗎？"
]
});

export const convenienceEndings = buildPhraseSet({
  idPrefix: "habit-convenience-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "convenience"
],
  semanticPrefix: "habit-convenience-ending",
  openings: [
    "便利沒有錯，",
    "順手很容易，"
],
  closings: [
    "但你接受一年總額嗎？",
    "你還覺得每次都沒差嗎？",
    "你願意讓它繼續自動發生嗎？"
]
});
