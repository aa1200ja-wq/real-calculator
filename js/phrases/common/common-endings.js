import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const commonEndings = buildPhraseSet({
  idPrefix: "common-ending",
  stage: "ending",
  scope: "common",
  semanticPrefix: "common-ending",
  openings: [
    "數字已經放在這裡，",
    "計算機沒有要阻止你，",
    "你當然還是可以照做，",
    "現實已經講完，",
    "選擇權還是在你手上，",
    "我們只負責把帳算清楚，",
    "這不是命令，",
    "你不用立刻改變，"
],
  closings: [
    "你還覺得值得嗎？",
    "你還想用原本的理由嗎？",
    "你願意繼續用同樣速度嗎？",
    "你現在會怎麼回答自己？",
    "你覺得這個交換公平嗎？",
    "你還要說這沒有影響嗎？",
    "你想繼續，還是先停一下？",
    "你會照原路走，還是保留調整空間？",
    "你覺得它真的有那個價值嗎？",
    "你要不要再誠實看一次？"
]
});
