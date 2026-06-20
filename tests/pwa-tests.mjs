import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

function readJson(path) {
  return JSON.parse(readFileSync(resolve(root, path), "utf8"));
}

function readPngSize(path) {
  const buffer = readFileSync(resolve(root, path));
  assert.equal(buffer.toString("ascii", 1, 4), "PNG");
  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  };
}

export function runPwaTests() {
  const manifest = readJson("manifest.webmanifest");
  assert.equal(manifest.name, "超真實計算機");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "./?source=pwa");
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512"));
  assert.ok(manifest.icons.some((icon) => icon.purpose === "maskable"));

  const iconChecks = [
    ["assets/icons/icon-192.png", 192],
    ["assets/icons/icon-512.png", 512],
    ["assets/icons/icon-maskable-512.png", 512],
    ["assets/icons/apple-touch-icon-180.png", 180]
  ];
  iconChecks.forEach(([path, expected]) => {
    assert.ok(existsSync(resolve(root, path)), `${path} 必須存在`);
    const size = readPngSize(path);
    assert.deepEqual(size, { width: expected, height: expected });
  });

  const index = readFileSync(resolve(root, "index.html"), "utf8");
  assert.match(index, /manifest\.webmanifest/);
  assert.match(index, /apple-touch-icon-180\.png/);
  assert.match(index, /offline-banner/);
  assert.match(index, /update-toast/);

  const worker = readFileSync(resolve(root, "service-worker.js"), "utf8");
  assert.match(worker, /real-calculator-v0\.5\.0/);
  assert.match(worker, /SKIP_WAITING/);
  assert.match(worker, /manifest\.webmanifest/);
  assert.match(worker, /js\/app\.js/);
  assert.match(worker, /css\/pwa\.css/);

  const vercel = readJson("vercel.json");
  assert.ok(Array.isArray(vercel.headers));
  assert.ok(vercel.headers.some((item) => item.source === "/service-worker.js"));
}
