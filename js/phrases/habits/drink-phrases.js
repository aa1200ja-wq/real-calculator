import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const drinkReframes = buildPhraseSet({
  idPrefix: "habit-drink-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "drink"
],
  semanticPrefix: "habit-drink-reframe",
  openings: [
    "把每杯飲料排成一列，",
    "把半糖少冰也放進年度帳單，",
    "把順手買飲料這件事拉長一年，"
],
  closings: [
    "糖可以減量，總額不會自動減半。",
    "吸管很輕，帳單還是很有重量。",
    "小額付款最後會全糖累積。",
    "原本的解渴就會變成固定支出。"
]
});

export const drinkQuestions = buildPhraseSet({
  idPrefix: "habit-drink-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "drink"
],
  semanticPrefix: "habit-drink-question",
  openings: [
    "如果全年飲料錢一次付款，",
    "如果每杯都換成一頓正餐，",
    "如果少買一半就能多存一筆，"
],
  closings: [
    "你還會每次順手加購嗎？",
    "你真的每杯都喝得開心嗎？",
    "你是在解渴，還是在維持習慣？",
    "你覺得這個甜度值得嗎？"
]
});

export const drinkEndings = buildPhraseSet({
  idPrefix: "habit-drink-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "drink"
],
  semanticPrefix: "habit-drink-ending",
  openings: [
    "飲料不是罪，",
    "你可以照喝，"
],
  closings: [
    "但你還要說它沒多少嗎？",
    "你覺得每週這個頻率合適嗎？",
    "你願意用同樣速度喝一年嗎？"
]
});
