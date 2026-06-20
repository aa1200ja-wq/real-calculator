function makeConditional({
  idPrefix,
  scenarioId,
  category = "*",
  flag,
  entries,
  levels = [4, 5],
  tones = ["sharp"]
}) {
  return entries.map((entry, index) => ({
    id: `${idPrefix}-${String(index + 1).padStart(2, "0")}`,
    scope: category === "*" ? "scenario" : "category",
    scenarioIds: [scenarioId],
    categories: [category],
    stage: entry.stage,
    levels: [...levels],
    tones: [...tones],
    semanticGroup: `${idPrefix}-${entry.group}`,
    requiredMetrics: [],
    requiredComparisons: [],
    flagsAll: [flag],
    flagsAny: [],
    flagsNone: [],
    priority: 5,
    text: entry.text
  }));
}

const purchaseExtreme = makeConditional({
  idPrefix: "conditional-purchase-income",
  scenarioId: "purchase",
  flag: "over-monthly-income",
  entries: [
    { stage: "reframe", group: "income", text: "這個價格已經超過你一整個月的收入，不是順手買，是整月交換。" },
    { stage: "reframe", group: "future", text: "你不是用這個月的零用錢買，是先借走未來一段生活空間。" },
    { stage: "question", group: "income", text: "如果整個月薪水只能換到{itemName}，你還覺得這只是普通消費嗎？" },
    { stage: "question", group: "emergency", text: "買完後如果立刻遇到急用，你準備拿哪一個月的生活補回來？" },
    { stage: "question", group: "work", text: "你願意把超過一整月的收入交出去，只換這一次升級嗎？" },
    { stage: "question", group: "delay", text: "如果多等一個月就不用那麼狼狽，你真的非今天買不可嗎？" },
    { stage: "ending", group: "choice", text: "你可以買，但你接受它比一個月薪水還重嗎？" },
    { stage: "ending", group: "truth", text: "現在還要說它只是有點貴嗎？" }
  ]
});

const salaryDrop = makeConditional({
  idPrefix: "conditional-salary-drop",
  scenarioId: "salary",
  flag: "large-hourly-drop",
  entries: [
    { stage: "reframe", group: "drop", text: "把通勤與無薪加班算回去後，你的時間時薪已經被削掉很大一塊。" },
    { stage: "reframe", group: "hidden", text: "薪水沒有少，但工作偷偷多拿走的時間已經足以改寫時薪。" },
    { stage: "question", group: "drop", text: "時薪掉了這麼多，你還能把通勤和加班當成免費附贈嗎？" },
    { stage: "question", group: "life", text: "如果每週都少掉這些自由時間，你願意再維持三年嗎？" },
    { stage: "question", group: "change", text: "如果換工作能拿回這些時間，你會不會開始認真比較？" },
    { stage: "question", group: "price", text: "這份薪水真的足以買下你被占用的整段生活嗎？" },
    { stage: "ending", group: "choice", text: "你可以留下，但你接受這個真實時薪嗎？" },
    { stage: "ending", group: "truth", text: "知道時間被打幾折後，你還只看月薪嗎？" }
  ]
});

const subscriptionUnused = makeConditional({
  idPrefix: "conditional-subscription-zero",
  scenarioId: "subscription",
  flag: "zero-usage",
  entries: [
    { stage: "reframe", group: "zero", text: "使用次數是零，所以它現在最完整的功能就是每月扣款。" },
    { stage: "reframe", group: "hope", text: "你付的不是使用費，是『總有一天會用』的保存費。" },
    { stage: "question", group: "zero", text: "一次都沒用，你還要把這筆扣款叫做划算嗎？" },
    { stage: "question", group: "renew", text: "如果今天不是自動續訂，你會主動重新買一次嗎？" },
    { stage: "question", group: "future", text: "你是真的下個月會用，還是又要把希望續訂一次？" },
    { stage: "question", group: "cancel", text: "取消只要幾分鐘，你為什麼願意繼續付整年？" },
    { stage: "ending", group: "choice", text: "你可以保留資格，但你真的需要它嗎？" },
    { stage: "ending", group: "truth", text: "帳單每月都有出席，你本人什麼時候要出席？" }
  ]
});

const savingNoDeadline = makeConditional({
  idPrefix: "conditional-saving-no-deadline",
  scenarioId: "saving",
  flag: "no-deadline",
  levels: [2, 3, 4, 5],
  tones: ["medium", "sharp"],
  entries: [
    { stage: "reframe", group: "date", text: "沒有期限的目標不會逾期，也很容易永遠停在『以後』。" },
    { stage: "question", group: "date", text: "沒有日期，你準備用什麼判斷自己有沒有變快？" },
    { stage: "question", group: "priority", text: "如果永遠都能延後，這個目標真的排在前面嗎？" },
    { stage: "ending", group: "choice", text: "你可以不趕，但要不要先給它一個日期？" }
  ]
});

const savingReached = makeConditional({
  idPrefix: "conditional-saving-reached",
  scenarioId: "saving",
  flag: "already-reached",
  levels: [1],
  tones: ["mild", "medium"],
  entries: [
    { stage: "reframe", group: "done", text: "這次不是被現實補刀，你已經把目標做完了。" },
    { stage: "question", group: "next", text: "目標已經達成，你要把下一筆錢放去哪裡？" },
    { stage: "question", group: "habit", text: "既然你證明自己做得到，要不要保留同樣的存款習慣？" },
    { stage: "ending", group: "choice", text: "這次值得問的不是能不能，而是下一步要什麼。" }
  ]
});

const smokingSixFigures = makeConditional({
  idPrefix: "conditional-smoking-six",
  scenarioId: "habit",
  category: "smoking",
  flag: "six-figure-year",
  entries: [
    { stage: "reframe", group: "year", text: "一年菸錢已經進入六位數，這不是零用錢，是一筆正式預算。" },
    { stage: "question", group: "phone", text: "一年能換好幾支手機，你真的要全部換成煙嗎？" },
    { stage: "question", group: "cash", text: "如果今天要一次付出六位數買菸，你還會立刻刷下去嗎？" },
    { stage: "ending", group: "choice", text: "一天幾百可以騙過感覺，六位數還騙得過你嗎？" }
  ]
});

const smokingMillion = makeConditional({
  idPrefix: "conditional-smoking-million",
  scenarioId: "habit",
  category: "smoking",
  flag: "million-decade",
  entries: [
    { stage: "reframe", group: "decade", text: "十年累積已經超過一百萬，你不是在買菸，是在燒一筆資產。" },
    { stage: "question", group: "home", text: "超過一百萬的煙灰，你覺得離頭期款還有多遠？" },
    { stage: "question", group: "decade", text: "如果十年前有人把一百萬放你面前，你會選現金還是十年份的煙？" },
    { stage: "ending", group: "choice", text: "十年後你想留下的是選擇，還是一百萬的煙灰？" }
  ]
});

export const conditionalPhrases = Object.freeze([
  ...purchaseExtreme,
  ...salaryDrop,
  ...subscriptionUnused,
  ...savingNoDeadline,
  ...savingReached,
  ...smokingSixFigures,
  ...smokingMillion
]);
