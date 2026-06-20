import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const shoppingReframes = buildPhraseSet({
  idPrefix: "habit-shopping-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "shopping"
],
  semanticPrefix: "habit-shopping-reframe",
  openings: [
    "把每次網購排成一列，",
    "把免運和順便買放進年度帳單，",
    "把收包裹的快樂拉長一年，"
],
  closings: [
    "快遞會很忙，帳戶也會一直有動靜。",
    "免運不會免掉商品本身的價格。",
    "每次「順便」最後都會集合成一筆。",
    "原本的快樂就會變成固定購物成本。"
]
});

export const shoppingQuestions = buildPhraseSet({
  idPrefix: "habit-shopping-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "shopping"
],
  semanticPrefix: "habit-shopping-question",
  openings: [
    "如果全年包裹一次送到，",
    "如果每件都要先穿滿十次，",
    "如果不能用免運當理由，"
],
  closings: [
    "你還會覺得只是幾單嗎？",
    "你真的每件都會用嗎？",
    "你是在買需要，還是在買收包裹的快樂？",
    "你還會照樣下單嗎？"
]
});

export const shoppingEndings = buildPhraseSet({
  idPrefix: "habit-shopping-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "shopping"
],
  semanticPrefix: "habit-shopping-ending",
  openings: [
    "網購可以買，",
    "收到包裹很快樂，"
],
  closings: [
    "但你接受一年總額嗎？",
    "你願意為這個感覺付這麼多嗎？",
    "你還要說每次都不多嗎？"
]
});
