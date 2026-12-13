#!/usr/bin/env node
/**
 * stats.json(매일 09:00 갱신)의 값으로 index.html 안의 YTSTATS 객체를 맞춥니다.
 *
 *   node scripts/sync-ytstats.mjs            # projects/netflix-pick/index.html
 *   node scripts/sync-ytstats.mjs <파일 경로>  # 다른 사본(예: apps/netflix-pick/index.html)
 *
 * - 이미 있는 작품 줄의 likes·updatedAt만 바꾸고, 줄 순서와 형식은 그대로 둡니다.
 * - stats.json에만 있고 YTSTATS에 없는 작품은 건너뜁니다(작품 추가는 TITLES 작업).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, "index.html");
const stats = JSON.parse(fs.readFileSync(path.join(ROOT, "stats.json"), "utf8"));

let html = fs.readFileSync(file, "utf8");
const start = html.indexOf("const YTSTATS = {");
const end = html.indexOf("\n};", start);
if (start < 0 || end < 0) throw new Error("index.html에서 YTSTATS 객체를 찾지 못했습니다.");
let block = html.slice(start, end + 3);
const before = block;

for (const [id, row] of Object.entries(stats.titles || {})) {
  if (!row || row.likes == null) continue;
  const re = new RegExp(`(\\b${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:\\{videoId:[^,]*, likes:)([^,]*)(, updatedAt:)([^}]*)(\\})`);
  if (!re.test(block)) {
    console.log(`· ${id} — YTSTATS에 없음(건너뜀)`);
    continue;
  }
  block = block.replace(re, (_, p1, _old, p3, _oldTs, p5) =>
    `${p1}${row.likes}${p3}"${row.updatedAt || stats.updatedAt}"${p5}`);
}
if (stats.updatedAt) {
  block = block.replace(/(const YTSTATS = \{\s*\n\s*updatedAt: )"[^"]*"/, `$1"${stats.updatedAt}"`);
}

if (block === before) {
  console.log(`변경 없음 — ${path.relative(process.cwd(), file)}`);
} else {
  fs.writeFileSync(file, html.slice(0, start) + block + html.slice(end + 3));
  console.log(`YTSTATS 갱신 — ${path.relative(process.cwd(), file)} (${Object.keys(stats.titles || {}).length}편 중 갱신)`);
}
