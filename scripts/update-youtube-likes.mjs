#!/usr/bin/env node
/**
 * 유튜브 공식 예고편의 실제 '좋아요' 수를 읽어 stats.json 을 갱신합니다.
 *
 * - 대상 영상: stats.json 의 titles[작품ID].videoId (없으면 예고편 미공개로 건너뜀)
 * - 유튜브 시청 페이지의 좋아요 버튼 접근성 문구에서 숫자를 읽습니다.
 *     예) "like this video along with 547 other people"
 * - 한 작품이 실패하면 그 작품의 이전 값을 그대로 두고 계속 진행합니다.
 *   (사이트에 0 이나 null 이 덮여 들어가지 않게)
 * - 하나라도 실패하면 종료 코드 1 → 워크플로가 커밋하지 않고 실패로 표시됩니다.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const statsPath = path.join(root, "stats.json");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

const stats = JSON.parse(await readFile(statsPath, "utf8"));
const entries = Object.entries(stats.titles).filter(([, row]) => row && row.videoId);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseLikes(html) {
  // 1) 좋아요 버튼 접근성 문구 (전체 자릿수, 쉼표 포함)
  let m = html.match(/like this video along with ([\d,]+) other people/);
  if (m) return Number(m[1].replace(/,/g, ""));
  m = html.match(/like this video along with ([\d,]+) people/);
  if (m) return Number(m[1].replace(/,/g, ""));
  m = html.match(/like this video along with 1 person/);
  if (m) return 1;
  // 2) ytInitialData 내부 카운터 (포맷이 바뀌었을 때 대비)
  m = html.match(/"likeCount"\s*:\s*"?(\d+)"?/);
  if (m) return Number(m[1]);
  return null;
}

async function fetchLikes(videoId) {
  const url = `https://www.youtube.com/watch?v=${videoId}&hl=en&gl=US`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": UA,
      "Accept-Language": "en-US,en;q=0.9",
      "Cache-Control": "no-cache",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const likes = parseLikes(html);
  if (likes !== null) return likes;
  // 페이지 어디에나 들어 있는 일반 문구로는 판단하지 않고, 플레이어 상태 값으로만 구분합니다.
  const status = (html.match(/"playabilityStatus"\s*:\s*\{\s*"status"\s*:\s*"([A-Z_]+)"/) || [])[1];
  if (status === "ERROR" || status === "UNPLAYABLE" || status === "LOGIN_REQUIRED") {
    throw new Error(`재생 불가 상태(${status}) — 영상 삭제·비공개이거나 차단됨`);
  }
  throw new Error("좋아요 수를 찾지 못함(페이지 형식 변경 또는 차단 의심)");
}

let updated = 0;
const failed = [];

for (const [id, row] of entries) {
  let likes = null;
  for (let attempt = 1; attempt <= 2 && likes === null; attempt++) {
    try {
      likes = await fetchLikes(row.videoId);
    } catch (err) {
      console.warn(`[${id}] ${row.videoId} 시도 ${attempt} 실패: ${err.message}`);
      if (attempt === 1) await sleep(4000);
      else failed.push(`${id}(${row.videoId}): ${err.message}`);
    }
  }
  if (likes !== null) {
    const changed = likes !== row.likes;
    row.likes = likes;
    row.updatedAt = new Date().toISOString();
    console.log(`[${id}] ${row.videoId} → ${likes.toLocaleString("en-US")} 좋아요${changed ? " (변경)" : ""}`);
    updated++;
  } else {
    console.log(`[${id}] 이전 값 유지: ${row.likes}`);
  }
  await sleep(1200);
}

if (updated > 0) {
  stats.updatedAt = new Date().toISOString();
  await writeFile(statsPath, JSON.stringify(stats, null, 2) + "\n", "utf8");
  console.log(`stats.json 갱신 완료 — ${updated}/${entries.length}편, updatedAt=${stats.updatedAt}`);
}

if (failed.length) {
  console.error(`실패 ${failed.length}건:\n- ${failed.join("\n- ")}`);
  process.exitCode = 1;
}
