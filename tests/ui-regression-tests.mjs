import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");

export function runUiRegressionTests() {
  const forms = read("css/forms.css");
  const results = read("css/results.css");
  const responsive = read("css/responsive.css");
  const resultView = read("js/views/result-view.js");
  const habitScenario = read("js/scenarios/habit-scenario.js");

  assert.match(forms, /\.field-control\s*\{[^}]*gap:\s*12px/s);
  assert.match(results, /\.result-title\s*\{[^}]*white-space:\s*nowrap/s);
  assert.match(results, /\.result-card-actions\s*\{/);
  assert.match(responsive, /@media \(max-width: 719px\)[\s\S]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(responsive, /\.scenario-card:last-child:nth-child\(odd\)[\s\S]*grid-column: 1 \/ -1/);
  assert.match(resultView, /isLast && actions/);
  assert.match(resultView, /className: "result-title"/);
  assert.match(resultView, /createCarousel\(result\.cards\.slice\(0, 3\), \{ onRestart, onHome \}\)/);
  assert.doesNotMatch(habitScenario, /\u{1F9CB}/u);
  assert.match(habitScenario, /icon: "🥤"/);
}
