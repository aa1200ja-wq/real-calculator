import { buildPhraseSet } from "../helpers/phrase-factory.js";

export const commonReframes = buildPhraseSet({
  idPrefix: "common-reframe",
  stage: "reframe",
  scope: "common",
  semanticPrefix: "common-reframe",
  openings: [
    "你以為這只是個小差距，",
    "你嘴裡的「先這樣」，",
    "單次看起來很輕，",
    "每次都不痛不癢，",
    "你不是突然失去很多，",
    "真正有份量的不是這一次，",
    "數字把整件事攤平之後，",
    "把每個小決定排成一列，",
    "你平常看不到的累積，",
    "這個數字沒有消失，"
],
  closings: [
    "放到長期裡就不是小事了。",
    "換成生活成本後，存在感突然很強。",
    "只是很有耐心地慢慢變大。",
    "最後還是會集合成一個完整結果。",
    "只是被拆小到比較不容易心痛。",
    "一旦拉長時間，語氣就完全不一樣。",
    "看起來就不像你原本說的那麼輕。",
    "其實一直在固定占用你的選擇。",
    "並沒有因為分開發生就變得更便宜。",
    "只是以前沒有人把它們放在一起。"
]
});
