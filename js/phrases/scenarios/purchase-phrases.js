import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const purchaseReframes = buildPhraseSet({
  idPrefix: "purchase-reframe",
  stage: "reframe",
  scope: "scenario",
  scenarioIds: [
    "purchase"
],
  semanticPrefix: "purchase-reframe",
  openings: [
    "把{itemName}放進帳單裡看，",
    "{price}出現在付款頁時，",
    "刷卡只要幾秒，",
    "把{itemName}換成工時後，",
    "把這筆消費放回生活裡，"
],
  closings: [
    "真正付出的還包括你要拿去交換的工作時間。",
    "背後其實站著{workHoursRequired}的勞動。",
    "後面的收入卻要花很久才補得回來。",
    "它就不像螢幕上的數字那麼輕。",
    "它實際上等於{eightHourDays}個完整工作日。",
    "本質上是在把未來一段時間先拿來付款。",
    "你花的是錢，也花掉了可支配的選擇。",
    "真正昂貴的是你為它騰出的生活空間。"
]
});

export const purchaseQuestions = buildPhraseSet({
  idPrefix: "purchase-question",
  stage: "question",
  scope: "scenario",
  scenarioIds: [
    "purchase"
],
  semanticPrefix: "purchase-question",
  openings: [
    "如果老闆現在要你多上{eightHourDays}天班，",
    "如果不能分期、不能刷卡，",
    "如果{itemName}要用{workHoursRequired}工作來換，",
    "如果買完後下個月突然有急用，",
    "如果三個月後新鮮感消失，"
],
  closings: [
    "你還會立刻答應嗎？",
    "你還覺得價格只是{price}嗎？",
    "你會不會先問自己真的需要嗎？",
    "你願意承擔這個選擇嗎？",
    "你覺得它值得占掉這麼多收入嗎？",
    "你買的是功能，還是短暫的升級感？",
    "你會因為今天很想要，就讓未來的自己付款嗎？",
    "你真的會用到足以回本嗎？"
]
});

export const purchaseEndings = buildPhraseSet({
  idPrefix: "purchase-ending",
  stage: "ending",
  scope: "scenario",
  scenarioIds: [
    "purchase"
],
  semanticPrefix: "purchase-ending",
  openings: [
    "你可以買{itemName}，",
    "沒有人要沒收你的購物車，",
    "買得起和買得值是兩件事，",
    "最後還是由你決定，"
],
  closings: [
    "但你還會說它只是小錢嗎？",
    "你覺得這個交換值得嗎？",
    "你願意為它工作這麼久嗎？",
    "你現在還想立刻結帳嗎？",
    "你要買東西，還是買一個當下的感覺？"
]
});
