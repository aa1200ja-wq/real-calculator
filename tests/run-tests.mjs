import { runCalculationTests } from "./calculation-tests.mjs";
import { runValidationTests } from "./validation-tests.mjs";
import { runStructureTests } from "./structure-tests.mjs";
import { runRealityTests } from "./reality-tests.mjs";
import { runPreferencesTests } from "./preferences-tests.mjs";
import { runPwaTests } from "./pwa-tests.mjs";
import { runUiRegressionTests } from "./ui-regression-tests.mjs";
import { runIntegrationTests } from "./integration-tests.mjs";
import { runHttpSmokeTests } from "./http-smoke-tests.mjs";

const suites = [
  ["計算公式", runCalculationTests],
  ["輸入驗證", runValidationTests],
  ["情境與結果結構", runStructureTests],
  ["詞庫與現實反問", runRealityTests],
  ["個人設定與參考值", runPreferencesTests],
  ["PWA 結構與圖示", runPwaTests],
  ["UI 回歸修正", runUiRegressionTests],
  ["完整資源與行數整合", runIntegrationTests],
  ["HTTP 靜態載入", runHttpSmokeTests]
];

let failed = 0;
for (const [name, run] of suites) {
  try {
    await run();
    console.log(`PASS ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}`);
    console.error(error);
  }
}

if (failed > 0) process.exitCode = 1;
else console.log("ALL TESTS PASSED");
