import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const lateNightReframes = buildPhraseSet({
  idPrefix: "habit-lateNight-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "lateNight"
],
  semanticPrefix: "habit-lateNight-reframe",
  openings: [
    "把每次宵夜排成一列，",
    "把半夜嘴饞放進年度帳單，",
    "把「最後一次」拉長一年，"
],
  closings: [
    "你買的不只食物，還有當下的嘴饞。",
    "短暫食慾最後會變成長期帳單。",
    "帳戶會把每次「最後一次」都記住。",
    "夜間小支出就會固定占一個位置。"
]
});

export const lateNightQuestions = buildPhraseSet({
  idPrefix: "habit-lateNight-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "lateNight"
],
  semanticPrefix: "habit-lateNight-question",
  openings: [
    "如果全年宵夜一次端上桌，",
    "如果每次嘴饞都換成一頓正餐，",
    "如果少吃一半就能存下一筆，"
],
  closings: [
    "你還會說只是偶爾嗎？",
    "你真的每次都餓嗎？",
    "你是在吃宵夜，還是在吃情緒？",
    "你覺得這個習慣值得嗎？"
]
});

export const lateNightEndings = buildPhraseSet({
  idPrefix: "habit-lateNight-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "lateNight"
],
  semanticPrefix: "habit-lateNight-ending",
  openings: [
    "宵夜可以吃，",
    "嘴饞不是犯法，"
],
  closings: [
    "但每次都需要嗎？",
    "你還想用同樣頻率繼續嗎？",
    "你接受一年總額嗎？"
]
});
