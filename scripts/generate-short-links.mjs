#!/usr/bin/env node
/**
 * Generate /<slug>/index.html redirect pages and 404.html from short-links.json.
 *
 * Add a slug:
 *   1. Put "slug": "https://myatagames.ru/play/?..." into short-links.json
 *   2. node scripts/generate-short-links.mjs
 *   3. Commit the JSON, generated pages, and 404.html
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "short-links.json");
const MARKER = "<!-- generated-short-link -->";
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const RESERVED = new Set([
  "play",
  "games",
  "dice",
  "privacy",
  "assets",
  "scripts",
  "404",
  "index",
]);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readLinks() {
  const raw = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error("short-links.json must be an object of slug -> url");
  }
  const links = {};
  for (const [slug, url] of Object.entries(raw)) {
    if (!SLUG_RE.test(slug)) {
      throw new Error(`Invalid slug: ${slug}`);
    }
    if (RESERVED.has(slug)) {
      throw new Error(`Slug collides with a reserved path: ${slug}`);
    }
    if (typeof url !== "string" || !url.startsWith("https://myatagames.ru/play/")) {
      throw new Error(`Invalid redirect for ${slug}: ${url}`);
    }
    links[slug] = url;
  }
  if (Object.keys(links).length === 0) {
    throw new Error("short-links.json is empty");
  }
  return links;
}

function redirectPage(slug, target) {
  const safe = escapeHtml(target);
  const jsTarget = JSON.stringify(target);
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <link rel="canonical" href="https://myatagames.ru/play/" />
  <meta http-equiv="refresh" content="0;url=${safe}" />
  <title>МЯТА</title>
  ${MARKER}
  <script>location.replace(${jsTarget});</script>
  <style>
    body { margin: 2rem; font-family: sans-serif; background: #07110e; color: #eef7f3; }
    a { color: #3ddc9a; }
  </style>
</head>
<body>
  <p><a href="${safe}">Открыть МЯТУ</a></p>
</body>
</html>
`;
}

function notFoundPage(links) {
  const json = JSON.stringify(links);
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="dark" />
  <meta name="robots" content="noindex" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="120x120" href="/favicon-120x120.png" />
  <link rel="apple-touch-icon" href="/icon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Unbounded:wght@700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/assets/site-header.css" />
  <title>Страница не найдена — МЯТА</title>
  ${MARKER}
  <script>
    (function () {
      var LINKS = ${json};
      var path = String(location.pathname || "/").toLowerCase().replace(/\\/+$/, "");
      var slug = path.charAt(0) === "/" ? path.slice(1) : path;
      if (slug && Object.prototype.hasOwnProperty.call(LINKS, slug)) {
        location.replace(LINKS[slug]);
      }
    })();
  </script>
  <style>
    :root {
      color-scheme: dark;
      --bg: #07110e;
      --ink: #eef7f3;
      --muted: #9aada4;
      --mint: #3ddc9a;
      --mint-ink: #062018;
      --line: rgba(255, 255, 255, .14);
      --panel: rgba(16, 28, 24, .92);
      --display: "Unbounded", "Segoe UI", sans-serif;
      --font: "Manrope", "Segoe UI", sans-serif;
    }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      font-family: var(--font);
      background:
        radial-gradient(1200px 600px at 50% -10%, rgba(61, 220, 154, .16), transparent 55%),
        var(--bg);
      color: var(--ink);
      line-height: 1.6;
      font-size: 16px;
    }
    .page {
      min-height: calc(100vh - 56px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 28px 16px;
    }
    .card {
      width: 100%;
      max-width: 520px;
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 24px;
      padding: 32px 24px;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0, 0, 0, .35);
    }
    h1 {
      margin: 0 0 10px;
      font-family: var(--display);
      font-size: 28px;
      line-height: 1.25;
    }
    p { margin: 0 0 20px; color: var(--muted); }
    .play {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      padding: 12px 18px;
      border-radius: 999px;
      background: var(--mint);
      color: var(--mint-ink);
      font-weight: 700;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <header class="site-header">
    <div class="site-header-inner">
      <a class="brand" href="/">
        <img src="/icon.png" width="36" height="36" alt="" />
        <strong>МЯТА</strong>
      </a>
      <nav class="nav" aria-label="Основная навигация">
        <a href="/games/">Игры</a>
        <a href="/dice/">Мятные грани</a>
        <a href="/play/">Играть</a>
      </nav>
    </div>
  </header>
  <div class="page">
    <main class="card">
      <h1>Страница не найдена</h1>
      <p>Такой страницы нет. Можно вернуться на главную или сразу открыть игру.</p>
      <a class="play" href="/play/">Открыть МЯТУ</a>
    </main>
  </div>
</body>
</html>
`;
}

function assertSafeTarget(slug) {
  const dir = path.join(ROOT, slug);
  const index = path.join(dir, "index.html");
  if (!fs.existsSync(dir)) return;
  const stat = fs.statSync(dir);
  if (!stat.isDirectory()) {
    throw new Error(`Refusing to overwrite existing path: ${slug}`);
  }
  if (!fs.existsSync(index)) {
    throw new Error(`Refusing to write into existing directory without index.html: ${slug}`);
  }
  const current = fs.readFileSync(index, "utf8");
  if (!current.includes(MARKER)) {
    throw new Error(`Refusing to overwrite existing page: ${slug}/index.html`);
  }
}

function removeStale(links) {
  for (const name of fs.readdirSync(ROOT)) {
    const dir = path.join(ROOT, name);
    const index = path.join(dir, "index.html");
    if (!fs.existsSync(index) || !fs.statSync(dir).isDirectory()) continue;
    const current = fs.readFileSync(index, "utf8");
    if (current.includes(MARKER) && !Object.prototype.hasOwnProperty.call(links, name)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
}

function main() {
  const links = readLinks();
  for (const slug of Object.keys(links)) {
    assertSafeTarget(slug);
  }
  const notFoundPath = path.join(ROOT, "404.html");
  if (fs.existsSync(notFoundPath)) {
    const current = fs.readFileSync(notFoundPath, "utf8");
    if (!current.includes(MARKER)) {
      throw new Error("Refusing to overwrite existing 404.html");
    }
  }
  for (const [slug, target] of Object.entries(links)) {
    const dir = path.join(ROOT, slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), redirectPage(slug, target));
  }
  fs.writeFileSync(notFoundPath, notFoundPage(links));
  removeStale(links);
  console.log(`Generated ${Object.keys(links).length} short links and 404.html`);
}

main();
