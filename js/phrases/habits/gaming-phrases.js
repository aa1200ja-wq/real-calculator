import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const gamingReframes = buildPhraseSet({
  idPrefix: "habit-gaming-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "gaming"
],
  semanticPrefix: "habit-gaming-reframe",
  openings: [
    "把每次課金排成一列，",
    "把每個小額禮包放進年度帳單，",
    "把虛擬升級拉長一年，"
],
  closings: [
    "遊戲角色升級時，現實帳戶也在掉血。",
    "小額付款最後會合成一張現實帳單。",
    "數位道具會增加，存款成長感可能會下降。",
    "原本的娛樂就會變成固定支出。"
]
});

export const gamingQuestions = buildPhraseSet({
  idPrefix: "habit-gaming-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "gaming"
],
  semanticPrefix: "habit-gaming-question",
  openings: [
    "如果全年課金一次扣完，",
    "如果這筆錢改買一支手機，",
    "如果遊戲明天關服，"
],
  closings: [
    "你還會覺得每次都不多嗎？",
    "你覺得得到的快樂值這個價格嗎？",
    "你會後悔多少？",
    "你的現實帳號升級了什麼？"
]
});

export const gamingEndings = buildPhraseSet({
  idPrefix: "habit-gaming-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "gaming"
],
  semanticPrefix: "habit-gaming-ending",
  openings: [
    "遊戲可以玩，",
    "課金不是問題，"
],
  closings: [
    "但你接受一年總額嗎？",
    "你還想用同樣速度升級嗎？",
    "你覺得這個交換值得嗎？"
]
});
