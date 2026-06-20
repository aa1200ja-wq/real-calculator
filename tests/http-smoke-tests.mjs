import assert from "node:assert/strict";
import { createReadStream, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const contentTypes = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json"
};

function appShellEntries() {
  const worker = readFileSync(resolve(root, "service-worker.js"), "utf8");
  const block = worker.match(/const APP_SHELL = \[([\s\S]*?)\];/);
  return [...block[1].matchAll(/"\.\/(.*?)"/g)].map((match) => match[1]);
}

function startServer() {
  const server = createServer((request, response) => {
    const rawPath = new URL(request.url, "http://localhost").pathname;
    const relativePath = rawPath === "/" ? "index.html" : decodeURIComponent(rawPath.slice(1));
    const filePath = resolve(root, relativePath);
    if (!filePath.startsWith(root)) {
      response.writeHead(403).end();
      return;
    }
    try {
      if (!statSync(filePath).isFile()) throw new Error("not file");
      response.writeHead(200, { "Content-Type": contentTypes[extname(filePath)] ?? "application/octet-stream" });
      createReadStream(filePath).pipe(response);
    } catch {
      response.writeHead(404).end("Not found");
    }
  });
  return new Promise((resolvePromise) => {
    server.listen(0, "127.0.0.1", () => resolvePromise(server));
  });
}

export async function runHttpSmokeTests() {
  const server = await startServer();
  const address = server.address();
  const base = `http://127.0.0.1:${address.port}`;
  try {
    for (const path of ["index.html", "manifest.webmanifest", "service-worker.js", ...appShellEntries()]) {
      const response = await fetch(`${base}/${path}`);
      assert.equal(response.status, 200, `${path} HTTP 狀態應為200`);
      const body = await response.arrayBuffer();
      assert.ok(body.byteLength > 0, `${path} 回應不得為空`);
    }
    const app = await fetch(`${base}/?scenario=habit`);
    assert.equal(app.status, 200);
    assert.match(await app.text(), /超真實計算機/);
  } finally {
    await new Promise((resolvePromise) => server.close(resolvePromise));
  }
}
