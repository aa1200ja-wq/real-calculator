import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const savingReframes = buildPhraseSet({
  idPrefix: "saving-reframe",
  stage: "reframe",
  scope: "scenario",
  scenarioIds: [
    "saving"
],
  semanticPrefix: "saving-reframe",
  openings: [
    "把目標和現在速度放在一起看，",
    "把每月實際存款攤開，",
    "把期限也放進公式後，",
    "目前的存款速度看起來穩定，",
    "把真正決定完成時間的數字攤開，"
],
  closings: [
    "你就會看到兩邊到底有沒有對上。",
    "完成日期就不再只是想像。",
    "差多少就會老實留在那裡。",
    "目標一大，時間還是會被拉長。",
    "從來不是你多想要，而是每月實際留下多少。",
    "關鍵就是每個月真正能保留下來的金額。",
    "看的不是願望強度，而是持續速度。",
    "最後還是回到你願不願意調整現在的分配。"
]
});

export const savingQuestions = buildPhraseSet({
  idPrefix: "saving-question",
  stage: "question",
  scope: "scenario",
  scenarioIds: [
    "saving"
],
  semanticPrefix: "saving-question",
  openings: [
    "如果照現在速度一直走，",
    "如果期限真的不能延後，",
    "如果每月要多存{monthlyGap}，",
    "如果不增加收入也不減少支出，",
    "如果這個目標對你真的重要，"
],
  closings: [
    "你願意接受這個完成時間嗎？",
    "你準備好改變每月分配了嗎？",
    "你會從哪裡挪出這筆差額？",
    "你覺得現在的做法夠嗎？",
    "你想保留現在生活，還是提早拿到結果？",
    "你願意為它固定放棄哪些支出？",
    "你會調整目標，還是調整速度？",
    "你真的有把它排進每月優先順序嗎？"
]
});

export const savingEndings = buildPhraseSet({
  idPrefix: "saving-ending",
  stage: "ending",
  scope: "scenario",
  scenarioIds: [
    "saving"
],
  semanticPrefix: "saving-ending",
  openings: [
    "目標不會跑掉，",
    "你可以慢慢來，",
    "期限可以改，",
    "數字不是要你焦慮，"
],
  closings: [
    "但你接受現在的速度嗎？",
    "你願意照這樣走到完成嗎？",
    "你要改日期，還是改每月金額？",
    "你覺得這個安排真的可行嗎？",
    "你準備好把它變成固定行動嗎？"
]
});
