import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const subscriptionReframes = buildPhraseSet({
  idPrefix: "subscription-reframe",
  stage: "reframe",
  scope: "scenario",
  scenarioIds: [
    "subscription"
],
  semanticPrefix: "subscription-reframe",
  openings: [
    "把訂閱攤成一整年後，",
    "每月扣款看起來很安靜，",
    "把沒使用的月份也算進去，",
    "帳單每個月都準時出席，",
    "用實際使用次數來看{subscriptionName}，"
],
  closings: [
    "你就會發現它一直在穩定收錢。",
    "累積起來一點都不安靜。",
    "每次使用的真實價格就浮出來了。",
    "你的使用紀錄不一定有同樣的出席率。",
    "真正的成本就不是月費而已。",
    "每次真的打開，價格可能比想像中高。",
    "最尷尬的不是貴，而是你根本沒用。",
    "它其實是在收「總有一天會用」的長期費用。"
]
});

export const subscriptionQuestions = buildPhraseSet({
  idPrefix: "subscription-question",
  stage: "question",
  scope: "scenario",
  scenarioIds: [
    "subscription"
],
  semanticPrefix: "subscription-question",
  openings: [
    "如果今天要你一次付一整年，",
    "如果每次打開都要現場付{costPerUse}，",
    "如果未來三個月都不會使用，",
    "如果不能自動續訂，",
    "如果你現在重新看到付款頁，"
],
  closings: [
    "你還會留下它嗎？",
    "你會覺得這次使用值得嗎？",
    "你還會讓它繼續扣嗎？",
    "你會主動再訂一次嗎？",
    "你訂的是服務，還是取消的拖延？",
    "你真的需要它，還是只是不想失去資格？",
    "你會不會先停一個月看看？",
    "你還會說月費才一點點嗎？"
]
});

export const subscriptionEndings = buildPhraseSet({
  idPrefix: "subscription-ending",
  stage: "ending",
  scope: "scenario",
  scenarioIds: [
    "subscription"
],
  semanticPrefix: "subscription-ending",
  openings: [
    "訂閱可以留，",
    "你不一定要立刻取消，",
    "使用權不是問題，",
    "帳單已經很有紀律，"
],
  closings: [
    "但你真的有在使用嗎？",
    "你覺得每次使用值這個價格嗎？",
    "你願意再付一年嗎？",
    "你要留下功能，還是留下習慣？",
    "你還想讓它自動續下去嗎？"
]
});
