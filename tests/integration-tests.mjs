import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function localReferences(html) {
  return [...html.matchAll(/(?:href|src)="(\.\/[^"?#]+)(?:[?#][^"]*)?"/g)]
    .map((match) => match[1].replace(/^\.\//, ""));
}

function appShellEntries(worker) {
  const block = worker.match(/const APP_SHELL = \[([\s\S]*?)\];/);
  assert.ok(block, "Service Worker 必須有 APP_SHELL");
  return [...block[1].matchAll(/"\.\/(.*?)"/g)].map((match) => match[1]);
}

function moduleImports(path) {
  const source = readFileSync(path, "utf8");
  return [...source.matchAll(/(?:from\s+|import\s*)["'](\.\.?\/[^"']+)["']/g)]
    .map((match) => resolve(dirname(path), match[1]));
}

export function runIntegrationTests() {
  const index = read("index.html");
  const requiredIds = [
    "splash-screen", "offline-banner", "app-shell", "app-header",
    "back-button", "progress-label", "progress-fill", "close-button",
    "screen-host", "update-toast", "update-now-button", "update-later-button",
    "pwa-dialog", "pwa-dialog-title", "pwa-dialog-copy", "pwa-dialog-close"
  ];
  requiredIds.forEach((id) => assert.match(index, new RegExp(`id="${id}"`)));

  const expectedStyles = [
    "base", "layout", "components", "forms", "home", "screens",
    "results", "carousel", "settings", "pwa", "splash", "responsive"
  ];
  expectedStyles.forEach((name) => {
    assert.match(index, new RegExp(`css/${name}\\.css`), `index.html 缺少 ${name}.css`);
  });

  const htmlRefs = localReferences(index);
  htmlRefs.forEach((path) => assert.ok(existsSync(resolve(root, path)), `HTML 資源不存在：${path}`));

  const worker = read("service-worker.js");
  const shell = appShellEntries(worker);
  assert.equal(new Set(shell).size, shell.length, "APP_SHELL 不得有重複資源");
  shell.forEach((path) => {
    const filePath = path || "index.html";
    assert.ok(existsSync(resolve(root, filePath)), `快取資源不存在：${path || "./"}`);
  });

  const runtimeFiles = walk(root)
    .map((path) => relative(root, path).replaceAll("\\", "/"))
    .filter((path) => /^(css|js|assets\/icons)\//.test(path));
  runtimeFiles.forEach((path) => assert.ok(shell.includes(path), `APP_SHELL 漏掉：${path}`));

  const jsFiles = walk(resolve(root, "js")).filter((path) => extname(path) === ".js");
  jsFiles.forEach((path) => {
    moduleImports(path).forEach((importPath) => {
      assert.ok(existsSync(importPath), `模組引用不存在：${relative(root, importPath)}`);
    });
  });

  const managedExtensions = new Set([".html", ".css", ".js", ".mjs"]);
  const managedFiles = walk(root).filter((path) => managedExtensions.has(extname(path)));
  managedFiles.forEach((path) => {
    const lines = readFileSync(path, "utf8").split(/\r?\n/).length;
    assert.ok(lines <= 250, `${relative(root, path)} 有 ${lines} 行，超過正常上限250行`);
    assert.ok(lines <= 300, `${relative(root, path)} 超過300行死線`);
    assert.ok(statSync(path).size > 0, `${relative(root, path)} 不得為空檔`);
  });
}
