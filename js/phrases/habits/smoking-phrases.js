import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const smokingReframes = buildPhraseSet({
  idPrefix: "habit-smoking-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "smoking"
],
  semanticPrefix: "habit-smoking-reframe",
  openings: [
    "把每天的菸錢排成一列，",
    "把每次點火都放進年度帳單，",
    "把一天幾百塊拉長一年，"
],
  closings: [
    "你吸進去的是煙，吐出去的是已付現金。",
    "它就像在分期燃燒存款。",
    "帳戶也會跟著固定少一點。",
    "頭期款目標就會被慢慢切掉一角。"
]
});

export const smokingQuestions = buildPhraseSet({
  idPrefix: "habit-smoking-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "smoking"
],
  semanticPrefix: "habit-smoking-question",
  openings: [
    "如果一年菸錢一次刷下去，",
    "如果每包都直接從頭期款扣，",
    "如果十年總額現在放在桌上，"
],
  closings: [
    "你還會說一天才幾百嗎？",
    "你覺得這個交換值得嗎？",
    "你是在抽菸，還是在燒掉未來的選擇？",
    "你願意讓它繼續自動發生嗎？"
]
});

export const smokingEndings = buildPhraseSet({
  idPrefix: "habit-smoking-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "smoking"
],
  semanticPrefix: "habit-smoking-ending",
  openings: [
    "你可以繼續抽，",
    "煙會散掉，"
],
  closings: [
    "但錢不會自己回來，你接受嗎？",
    "你還覺得總額只是小錢嗎？",
    "你願意用這個速度再燒一年嗎？"
]
});
