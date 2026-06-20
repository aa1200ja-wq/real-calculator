import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const deliveryReframes = buildPhraseSet({
  idPrefix: "habit-delivery-reframe",
  stage: "reframe",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "delivery"
],
  semanticPrefix: "habit-delivery-reframe",
  openings: [
    "把每次外送排成一列，",
    "把不想下樓也放進年度帳單，",
    "把今天不想出門拉長一年，"
],
  closings: [
    "你買的不只餐點，還有不想移動的權利。",
    "便利性就會變成固定支出。",
    "每次省下的力氣都會留下價格。",
    "原本的方便就會累積成很有份量的一筆。"
]
});

export const deliveryQuestions = buildPhraseSet({
  idPrefix: "habit-delivery-question",
  stage: "question",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "delivery"
],
  semanticPrefix: "habit-delivery-question",
  openings: [
    "如果每次外送都要另外標出便利費，",
    "如果全年外送一次結帳，",
    "如果改成自己取餐能省下一筆，"
],
  closings: [
    "你還會每次都按下單嗎？",
    "你覺得這份方便值多少？",
    "你是在買食物，還是在買不用動？",
    "你願意繼續用同樣速度嗎？"
]
});

export const deliveryEndings = buildPhraseSet({
  idPrefix: "habit-delivery-ending",
  stage: "ending",
  scope: "category",
  scenarioIds: [
    "habit"
],
  categories: [
    "delivery"
],
  semanticPrefix: "habit-delivery-ending",
  openings: [
    "方便有價，",
    "外送可以叫，"
],
  closings: [
    "但每一次都值得嗎？",
    "你還覺得它只是餐費嗎？",
    "你願意為不下樓付這麼多嗎？"
]
});
