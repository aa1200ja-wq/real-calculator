import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const salaryReframes = buildPhraseSet({
  idPrefix: "salary-reframe",
  stage: "reframe",
  scope: "scenario",
  scenarioIds: [
    "salary"
],
  semanticPrefix: "salary-reframe",
  openings: [
    "只看帳面工時時，",
    "把通勤放回一天裡，",
    "把無薪加班算進去後，",
    "你的月薪看起來沒變，",
    "把被占用的時間全部攤開，"
],
  closings: [
    "生活被占用的時間就比薪資單寫得更多。",
    "每天都會從自由時間裡固定扣走一段。",
    "它沒有薪水，不代表沒有成本。",
    "真正的分母立刻變大。",
    "工作拿走的就不只公司裡那幾個小時。",
    "你每天可自由安排的時間也跟著縮小。",
    "時薪看起來就誠實多了。",
    "不是薪水變少，而是以前少算了很多時間。"
]
});

export const salaryQuestions = buildPhraseSet({
  idPrefix: "salary-question",
  stage: "question",
  scope: "scenario",
  scenarioIds: [
    "salary"
],
  semanticPrefix: "salary-question",
  openings: [
    "如果每天通勤都算成你的人生時間，",
    "如果加班從來沒有補回來，",
    "如果換一份工作能少掉這些占用，",
    "如果把每月被占用的時間全部攤開，",
    "如果這個時薪要維持三年，"
],
  closings: [
    "你還覺得這份薪水一樣好看嗎？",
    "你願意繼續把它當成免費嗎？",
    "你會不會重新比較一次？",
    "你覺得這份交換合理嗎？",
    "你還願意接受同樣的生活節奏嗎？",
    "你是在領薪水，還是在出售整天的可用時間？",
    "這份工作值得拿走這麼多生活嗎？",
    "你會想留下，還是開始找選項？"
]
});

export const salaryEndings = buildPhraseSet({
  idPrefix: "salary-ending",
  stage: "ending",
  scope: "scenario",
  scenarioIds: [
    "salary"
],
  semanticPrefix: "salary-ending",
  openings: [
    "工作不是只看薪水，",
    "這個數字不代表你一定要離職，",
    "你可以繼續做這份工作，",
    "現實時薪只是把時間算回來，"
],
  closings: [
    "但你還覺得它值得嗎？",
    "你願意用同樣條件再換一年嗎？",
    "你覺得這個交換公平嗎？",
    "你還會只看月薪嗎？",
    "你想繼續接受，還是開始調整？"
]
});
