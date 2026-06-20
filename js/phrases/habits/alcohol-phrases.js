import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const alcoholReframes = buildPhraseSet({
  idPrefix: "habit-alcohol-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "alcohol"
],
  semanticPrefix: "habit-alcohol-reframe",
  openings: [
    "把每次喝酒排成一列，",
    "把每次乾杯放進年度帳單，",
    "把買放鬆這件事拉長一年，"
],
  closings: [
    "你買的不只是酒，還有當下的情緒出口。",
    "乾杯很快，年度帳單記得很清楚。",
    "帳戶會比你更清醒地記住每一次。",
    "原本的放鬆就會變成固定情緒成本。"
]
});

export const alcoholQuestions = buildPhraseSet({
  idPrefix: "habit-alcohol-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "alcohol"
],
  semanticPrefix: "habit-alcohol-question",
  openings: [
    "如果全年酒錢一次倒進杯子，",
    "如果每次喝酒都要先看年度總額，",
    "如果少喝一半能換一趟旅行，"
],
  closings: [
    "你還會覺得每次都不多嗎？",
    "你真的每次都需要嗎？",
    "你是在買酒，還是在買暫時放鬆？",
    "你覺得這個交換值得嗎？"
]
});

export const alcoholEndings = buildPhraseSet({
  idPrefix: "habit-alcohol-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "alcohol"
],
  semanticPrefix: "habit-alcohol-ending",
  openings: [
    "喝酒可以是享受，",
    "放鬆很重要，"
],
  closings: [
    "但每次都值得嗎？",
    "你接受一年總額嗎？",
    "你願意繼續用同樣速度嗎？"
]
});
