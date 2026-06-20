import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const coffeeReframes = buildPhraseSet({
  idPrefix: "habit-coffee-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "coffee"
],
  semanticPrefix: "habit-coffee-reframe",
  openings: [
    "把每天的咖啡排成一列，",
    "把每一杯咖啡放進年度帳單，",
    "把買清醒這件事拉長一年，"
],
  closings: [
    "一小段薪水就會固定變成香氣。",
    "帳戶會比你更早清醒。",
    "提神時間通常比付款影響短很多。",
    "原本的小習慣就突然很有重量。"
]
});

export const coffeeQuestions = buildPhraseSet({
  idPrefix: "habit-coffee-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "coffee"
],
  semanticPrefix: "habit-coffee-question",
  openings: [
    "如果一年咖啡費一次刷下去，",
    "如果每杯都要用一頓飯交換，",
    "如果少喝一半就能多一筆旅行金，"
],
  closings: [
    "你還會說一天才一杯嗎？",
    "你覺得每杯都真的值得嗎？",
    "你喝的是咖啡，還是離開座位的理由？",
    "你願意繼續用同樣速度嗎？"
]
});

export const coffeeEndings = buildPhraseSet({
  idPrefix: "habit-coffee-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "coffee"
],
  semanticPrefix: "habit-coffee-ending",
  openings: [
    "咖啡可以喝，",
    "清醒很重要，"
],
  closings: [
    "但每一杯都有必要嗎？",
    "你還覺得一年總額很輕嗎？",
    "你願意為這個習慣付這麼久嗎？"
]
});
