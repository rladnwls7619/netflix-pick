#!/usr/bin/env node
/**
 * PICKLIST 작품별 정적 SEO 페이지 생성기
 *
 * index.html 안의 TITLES(작품 데이터)와 YTSTATS / stats.json(예고편 좋아요)을 읽어
 *   pick/<slug>/index.html        (한국어)
 *   pick/<slug>/en/index.html     (English)
 *   pick/index.html , pick/en/index.html  (전체 목록)
 *   sitemap.xml                   (메인 + 작품 페이지 + 정책ページ)
 * 를 다시 씁니다. 작품·문구를 고친 뒤에는 이 스크립트를 한 번 돌리면 됩니다.
 *
 *   node scripts/build-pick-pages.mjs
 *
 * 빌드 도구·서버는 필요 없습니다. 결과는 그대로 정적 호스팅(Vercel · GitHub Pages)에서 동작합니다.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EDITORIAL_NOTES } from "./editorial-notes.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://thepicklist.vercel.app";
const TODAY = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());

/* ─────────────── 작품 데이터 읽기 ─────────────── */
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

function grabArray(startMarker, endMarker) {
  const i = indexHtml.indexOf(startMarker);
  if (i < 0) throw new Error(`index.html에서 "${startMarker}"를 찾지 못했습니다.`);
  const j = indexHtml.indexOf(endMarker, i);
  if (j < 0) throw new Error(`index.html에서 "${startMarker}"의 끝을 찾지 못했습니다.`);
  return indexHtml.slice(i, j + endMarker.length);
}

const TITLES = new Function(grabArray("const TITLES = [", "\n];") + "\nreturn TITLES;")();
const YTSTATS = new Function(grabArray("const YTSTATS = {", "\n};") + "\nreturn YTSTATS;")();
if (!Array.isArray(TITLES) || !TITLES.length) throw new Error("TITLES가 비어 있습니다.");

/* stats.json(매일 갱신)의 값이 더 새로우면 그 값을 씁니다 — 메인 페이지와 같은 규칙 */
const statsPath = path.join(ROOT, "stats.json");
const stats = fs.existsSync(statsPath) ? JSON.parse(fs.readFileSync(statsPath, "utf8")) : null;
const ts = (x) => { const v = Date.parse(x || ""); return isNaN(v) ? 0 : v; };
if (stats && stats.titles) {
  for (const id of Object.keys(YTSTATS.titles)) {
    const row = stats.titles[id];
    if (!row || row.likes == null) continue;
    const cur = YTSTATS.titles[id] || {};
    if (cur.likes != null && ts(cur.updatedAt) > ts(row.updatedAt || stats.updatedAt)) continue;
    YTSTATS.titles[id] = {
      videoId: row.videoId || cur.videoId || null,
      likes: Number(row.likes),
      updatedAt: row.updatedAt || stats.updatedAt || null,
    };
  }
  if (stats.updatedAt && ts(stats.updatedAt) >= ts(YTSTATS.updatedAt)) YTSTATS.updatedAt = stats.updatedAt;
}
const trailerDatesPath = path.join(ROOT, "scripts", "pick-trailer-dates.json");
const TRAILER_DATES = fs.existsSync(trailerDatesPath)
  ? JSON.parse(fs.readFileSync(trailerDatesPath, "utf8"))
  : {};

/* ─────────────── 슬러그 ─────────────── */
/* 주소는 사람이 읽을 수 있는 고유 URL. 작품을 추가하면 여기에 한 줄 더합니다. */
const SLUGS = {
  doomsday: "avengers-doomsday",
  dune3: "dune-part-three",
  jumanji: "jumanji-open-world",
  hyeonhok: "hyeonhok",
  ahsoka2: "ahsoka-season-2",
  signal2: "second-signal",
  daetalchul: "great-escape-urban-legends",
  daeri: "the-substitute",
  cross2: "mission-cross-2",
  tantara: "tantara",
  blueroad: "the-blue-road",
  hon: "the-twilight-between-us",
  cliff: "cliff-booth",
  raygunn: "ray-gunn",
  pride: "pride-and-prejudice",
  jonbenet: "jonbenet-ramsey",
  quiztopia: "quiztopia",
  emilyparis: "emily-in-paris-final-season",
  ccw3: "culinary-class-wars-3",
  thetake: "the-take",
  blueeye: "blue-eye-samurai-season-2",
  sakamoto: "sakamoto-days-2",
  threebody: "3-body-problem-season-2",
  ink: "ink",
  narnia: "narnia-magicians-nephew",
  onepiece: "the-one-piece",
  thespot: "the-spot",
  lincoln5: "lincoln-lawyer-season-5",
  saturnreturn: "saturn-return",
  king: "searching-for-the-king",
  ageinnocence: "age-of-innocence",
  fight84: "fight-for-84",
  kennedy: "kennedy",
  jojo: "steel-ball-run",
  painter: "painter",
  gift: "gift",
  highkorea: "high-korea-under-the-influence",
  awakening: "awakening",
  assembly: "my-ghostly-running-mate",
  retired: "retired-personnel-management",
  jeonggane: "cattle-run",
  gukje2: "ode-to-my-father-2",
  hirayasumi: "hirayasumi",
  sticks: "the-sticks",
  angrybirds3: "angry-birds-movie-3",
  mahoyo: "witch-on-the-holy-night",
  bridebarrier: "bride-of-the-barrier-master",
  gundamseedzero: "gundam-seed-freedom-zero",
  iceage6: "ice-age-boiling-point",
  ghostnight: "ghost-end-of-night",
  medalist: "medalist-the-movie",
  gatto: "gatto",
  doraemon46: "doraemon-nobitas-steam-powered-time-machine",
  girlsbandcry: "girls-band-cry-the-movie",
  spiderverse3: "spider-man-beyond-the-spider-verse",
  shrek5: "shrek-5",
  heartsping: "heartsping-legend-of-the-whale-heartstone",
  spiderman2: "your-friendly-neighborhood-spider-man-season-2",
  fujiyamaboy: "from-neet-to-peak",
  sonic4: "sonic-the-hedgehog-4",
  wildwood: "wildwood",
  yourground: "on-your-ground",
  twistedwonderland: "twisted-wonderland-episode-of-savanaclaw",
  golddigger: "gold-digger",
  haikyu: "haikyu-vs-the-little-giant",
  opgodvalley: "one-piece-film-god-valley",
  gumihodam: "tale-of-the-nine-tailed-origins",
  mymonster: "my-cutie-pie-monster",
  thetwin: "the-twin",
  teencop: "teen-cop",
  prisongourmet: "prison-gourmet",
  godzillakong: "godzilla-x-kong-supernova",
  exorcist: "the-exorcist-martyrs",
  zelda: "the-legend-of-zelda",
  nighttales: "night-tales-club",
  playdead: "play-dead",
  bread: "bread-barbershop-timemachine",
  xchange5: "exchange-5",
  ghosts: "anything-but-ghosts",
  werwulf: "werwulf",
  falseangels: "fall-in-love-you-false-angels",
  grotesqqque: "grotesqqque",
  bridgerton5: "bridgerton-season-5",
  oswald: "disneys-oswald",
  sigoreu: "sigoreu-amor",
  zeroad: "zero-ad",
  apothecary: "apothecary-diaries-late-ladys-treasure",
  bluelock: "blue-lock",
  notalone: "not-alone",
  httyd2: "how-to-train-your-dragon-2",
};
for (const t of TITLES) {
  if (!SLUGS[t.id]) throw new Error(`슬러그가 없습니다: ${t.id} — scripts/build-pick-pages.mjs 의 SLUGS 에 추가하세요.`);
}
const slugOf = (item) => SLUGS[item.id];

/* ─────────────── 공통 도우미 ─────────────── */
const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const PLATFORMS = {
  netflix: { ko: "넷플릭스", en: "Netflix", tag: "NETFLIX" },
  disney: { ko: "디즈니+", en: "Disney+", tag: "DISNEY+" },
  tving: { ko: "티빙", en: "TVING", tag: "TVING" },
  theater: { ko: "극장", en: "Theatres", tag: "THEATRES" },
};
const platOf = (item) => item.platform || "netflix";
const platName = (k, lang) => (PLATFORMS[k] || PLATFORMS.netflix)[lang];
const platTag = (k, lang) => (k === "theater" ? (lang === "ko" ? "극장" : "THEATRES") : (PLATFORMS[k] || PLATFORMS.netflix).tag);

const CTY = {
  KR: { ko: "대한민국", en: "Korea" },
  US: { ko: "미국", en: "United States" },
  JP: { ko: "일본", en: "Japan" },
  GLOBAL: { ko: "전 세계", en: "Worldwide" },
};
const ctyText = (item, lang) => (item.countries || ["GLOBAL"]).map((c) => (CTY[c] ? CTY[c][lang] : c)).join(" · ");

const MON_FULL_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WD_KO = ["일", "월", "화", "수", "목", "금", "토"];
const WD_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function dateText(iso, lang) {
  if (!iso) return lang === "ko" ? "공개일 미정" : "Release date TBA";
  const d = new Date(iso + "T00:00:00Z");
  if (isNaN(d.getTime())) return iso;
  const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, day = d.getUTCDate(), w = d.getUTCDay();
  return lang === "ko"
    ? `${y}년 ${m}월 ${day}일 (${WD_KO[w]})`
    : `${MON_FULL_EN[m - 1]} ${day}, ${y} (${WD_EN[w]})`;
}
function shortDate(iso, lang) {
  if (!iso) return lang === "ko" ? "공개일 미정" : "Date TBA";
  const d = new Date(iso + "T00:00:00Z");
  return lang === "ko"
    ? `${d.getUTCMonth() + 1}.${String(d.getUTCDate()).padStart(2, "0")}`
    : `${MON_FULL_EN[d.getUTCMonth()].slice(0, 3)} ${d.getUTCDate()}`;
}
const nf = (n, lang) => Number(n).toLocaleString(lang === "ko" ? "ko-KR" : "en-US");

function asOf(iso, lang) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(d);
  const g = (k) => (p.find((x) => x.type === k) || {}).value || "";
  return lang === "ko"
    ? `${g("year")}.${g("month")}.${g("day")} ${g("hour")}:${g("minute")} KST`
    : `${g("month")}/${g("day")}/${g("year")} ${g("hour")}:${g("minute")} KST`;
}

const ytOf = (item) => {
  const row = (YTSTATS.titles && YTSTATS.titles[item.id]) || {};
  const n = row.likes == null ? NaN : Number(row.likes);
  const vid = row.videoId || null;
  return { videoId: vid, likes: isNaN(n) ? null : n, updatedAt: row.updatedAt || null };
};
const vidOf = (item) => {
  const t = item.trailer;
  const v = (t && t.url && (t.url.match(/[?&]v=([\w-]{11})/) || [])[1]) || ytOf(item).videoId;
  return v || null;
};

/* 월만 확정된 작품(예: 2027년 1월 개봉 확정, 날짜 미발표)에 쓰는 문구 */
const MONTH_KEY_ISO = { nov: "2026-11", dec: "2026-12", jan: "2027-01", feb: "2027-02", mar: "2027-03", apr: "2027-04", may: "2027-05", jun: "2027-06" };
function monthText(item, lang) {
  const iso = MONTH_KEY_ISO[item.month];
  if (!iso) return lang === "ko" ? "공개일 미정" : "Release date TBA";
  const y = iso.slice(0, 4), m = +iso.slice(5, 7);
  const verb = platOf(item) === "theater" ? "개봉" : "공개";
  return lang === "ko" ? `${y}년 ${m}월 ${verb} 예정` : `${MON_FULL_EN[m - 1]} ${y}`;
}

/* 목록 카드의 짧은 날짜 — 날짜가 없고 월만 확정된 작품은 "1월"로 */
function listDate(item, lang) {
  if (item.dateISO) return shortDate(item.dateISO, lang);
  if (item.status === "production") return lang === "ko" ? "공개일 미정" : "TBA";
  const iso = MONTH_KEY_ISO[item.month];
  if (!iso) return lang === "ko" ? "공개일 미정" : "TBA";
  const y = iso.slice(0, 4), m = +iso.slice(5, 7);
  return lang === "ko" ? `${m}월` : `${MON_FULL_EN[m - 1].slice(0, 3)} ${y}`;
}

function statusText(item, lang) {
  const theater = platOf(item) === "theater";
  if (item.status === "production") return lang === "ko" ? "제작 중 · 공개일 미정" : "In production · date TBA";
  if (!item.dateISO) return lang === "ko" ? (theater ? "개봉 예정 · 날짜 미정" : "공개 예정 · 날짜 미정") : (theater ? "Coming to cinemas · date TBA" : "Coming soon · date TBA");
  if (item.status === "released") return lang === "ko" ? (theater ? "개봉 중" : "공개 중") : (theater ? "In cinemas" : "Available now");
  return lang === "ko" ? (theater ? "개봉 예정" : "공개 예정") : (theater ? "Coming to cinemas" : "Coming soon");
}
const dateLabel = (item) => {
  const ko = platOf(item) === "theater" ? "개봉일" : "공개일";
  const en = platOf(item) === "theater" ? "Release date" : "Release date";
  return { ko, en };
};
const kindWord = (item, lang) => {
  if (item.kind === "movie") return lang === "ko" ? "영화" : "Film";
  return lang === "ko" ? "시리즈" : "Series";
};

/* ─────────────── 시청연령(관람등급) ───────────────
   rating:{kr,us} — kr은 한국 등급(전체=all, 12+, 15+, 19+, null=미정), us는 미국 기준(PG-13, TV-MA 등, null=없음/미정).
   한국어 페이지는 한국 등급을, English 페이지는 미국 등급(없으면 한국 등급)을 대표 배지로 씁니다. */
const RATE_LEVEL = { all: "all", "12+": "12", "15+": "15", "19+": "19" };
const ratingOf = (item) => (item && item.rating) || {};
const krEn = (k) => (k === "all" ? "ALL" : k);
const krKoFull = (k) => (k === "all" ? "전체 관람가" : k.replace("+", "세 이상 관람가"));
function usLevelClass(us) {
  if (/^(G|TV-Y|TV-Y7|TV-G|TV-PG)$/.test(us)) return "all";
  if (us === "PG") return "12";
  if (us === "PG-13" || us === "TV-14") return "15";
  return "19";
}
function rateBadgeOf(item, lang) {
  const r = ratingOf(item);
  if (lang === "en") {
    if (r.us) return { text: r.us, cls: "r-" + usLevelClass(r.us) };
    if (r.kr) return { text: krEn(r.kr), cls: "r-" + RATE_LEVEL[r.kr] };
    return { text: "TBD", cls: "r-tbd" };
  }
  if (r.kr) return { text: r.kr === "all" ? "전체" : r.kr, cls: "r-" + RATE_LEVEL[r.kr] };
  return { text: "미정", cls: "r-tbd" };
}
function rateBadgeHTML(item, lang) {
  const b = rateBadgeOf(item, lang);
  return `<span class="badge rate ${b.cls}">${esc(b.text)}</span>`;
}
function rateDetail(item, lang) {
  const r = ratingOf(item);
  if (lang === "en") {
    const p = [];
    if (r.us) p.push(r.us + " (US)");
    if (r.kr) p.push(krEn(r.kr) + " (Korea)");
    return p.length ? p.join(" · ") : "TBD — not yet rated";
  }
  if (!r.kr && !r.us) return "미정 — 공식 등급 발표 전";
  const p = [];
  if (r.kr) p.push(krKoFull(r.kr) + " (한국)");
  else p.push("한국 등급 미정");
  if (r.us) p.push(r.us + " (미국)");
  return p.join(" · ");
}

/* ─────────────── 관련 작품 ─────────────── */
function relatedTo(item, n = 4) {
  const base = Date.parse((item.dateISO || "2099-01-01") + "T00:00:00Z");
  return TITLES.filter((x) => x.id !== item.id)
    .map((x) => {
      let score = 0;
      if (platOf(x) === platOf(item)) score += 4;
      if (x.kind === item.kind) score += 1;
      if (x.month === item.month) score += 2;
      if ((x.countries || []).some((c) => (item.countries || []).includes(c))) score += 1;
      const gap = Math.abs(Date.parse((x.dateISO || "2099-01-01") + "T00:00:00Z") - base);
      return { x, score, gap };
    })
    .sort((a, b) => b.score - a.score || a.gap - b.gap || a.x.id.localeCompare(b.x.id))
    .slice(0, n)
    .map((r) => r.x);
}

/* ─────────────── 페이지 스타일 ─────────────── */
const CSS = String.raw`
:root{
  --ink:#0B0B0F; --ink2:#111117; --ink3:#191922;
  --line:rgba(255,255,255,.10); --line2:rgba(255,255,255,.06);
  --red:#E50914; --gold:#E8C37A; --navy:#1F57E0; --pink:#FF2E63;
  --text:#F2F0EA; --muted:#9B9BA7; --muted2:#6f6f7d;
  color-scheme:dark;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{
  margin:0; background:var(--ink); color:var(--text);
  font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;
  line-height:1.68; letter-spacing:-.01em; word-break:keep-all; overflow-wrap:break-word;
  background-image:
    radial-gradient(120% 60% at 10% -10%, rgba(229,9,20,.18), transparent 60%),
    radial-gradient(80% 50% at 95% 0%, rgba(232,195,122,.09), transparent 62%);
  background-attachment:fixed;
  padding-bottom:calc(40px + env(safe-area-inset-bottom));
}
a{color:inherit}
.wrap{max-width:1040px;margin:0 auto;padding:0 18px}
.mast{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px 18px 12px;max-width:1040px;margin:0 auto}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;min-width:0}
.brand .mark{width:7px;height:26px;background:var(--red);border-radius:2px;box-shadow:0 0 18px rgba(229,9,20,.8);flex:0 0 auto}
.brand b{font-family:'Barlow Condensed',Pretendard,sans-serif;font-weight:700;font-size:20px;letter-spacing:.14em;text-transform:uppercase;line-height:1}
.brand small{display:block;font-size:10px;letter-spacing:.06em;color:var(--muted);font-weight:500;margin-top:4px;text-transform:none}
.mast .lang{font-size:12px;font-weight:600;letter-spacing:.06em;color:var(--muted);text-decoration:none;
  border:1px solid var(--line);border-radius:999px;padding:8px 13px;background:rgba(255,255,255,.04);flex:0 0 auto}
.mast .lang:hover{color:var(--text);border-color:rgba(255,255,255,.28)}
.crumb{font-size:11.5px;color:var(--muted2);padding:0 0 14px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.crumb a{color:var(--muted);text-decoration:none;border-bottom:1px solid transparent}
.crumb a:hover{border-bottom-color:rgba(255,255,255,.35)}
.crumb i{font-style:normal;opacity:.5}
.hero{position:relative;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:#08080b;box-shadow:0 24px 60px rgba(0,0,0,.5)}
.hero img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover}
.hero .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,15,.05) 35%,rgba(11,11,15,.72) 82%,rgba(11,11,15,.94))}
.hero .badges{position:absolute;left:16px;bottom:14px;right:16px;display:flex;flex-wrap:wrap;gap:7px;align-items:center}
.badge{display:inline-flex;align-items:center;font-family:'Barlow Condensed',Pretendard,sans-serif;font-size:11px;font-weight:700;
  letter-spacing:.12em;text-transform:uppercase;padding:4px 8px;border-radius:3px;background:rgba(229,9,20,.94);color:#fff}
.badge.disney{background:var(--navy)} .badge.tving{background:var(--pink)}
.badge.theater{background:var(--gold);color:#20180a}
.badge.plain{background:rgba(255,255,255,.16);color:#f2f0ea;backdrop-filter:blur(4px);letter-spacing:.06em;font-family:Pretendard,sans-serif;font-weight:600;font-size:11px}
.badge.rate{background:#1F8F5F;color:#fff;letter-spacing:.04em;font-variant-numeric:tabular-nums}
.badge.rate.r-12{background:#2C6FDB}
.badge.rate.r-15{background:#E8A317;color:#1a1200}
.badge.rate.r-19{background:#D7192D}
.badge.rate.r-tbd{background:rgba(255,255,255,.1);border:1px dashed rgba(255,255,255,.46);color:#f2f0ea;backdrop-filter:blur(4px);font-family:Pretendard,sans-serif;font-weight:600}
.h1block{padding:22px 2px 0}
h1{font-family:'Black Han Sans',Pretendard,sans-serif;font-weight:400;font-size:clamp(30px,7.4vw,50px);line-height:1.08;margin:0;letter-spacing:-.02em}
.sub{font-family:'Barlow Condensed',Pretendard,sans-serif;font-size:15px;letter-spacing:.04em;color:var(--muted);margin:8px 0 0}
.lead{margin:14px 0 0;color:#d9d7d2;font-size:15px;max-width:64ch}
.facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line2);
  border:1px solid var(--line);border-radius:14px;overflow:hidden;margin:26px 0 0}
.facts div{background:rgba(255,255,255,.025);padding:13px 14px}
.facts dt{font-family:'Barlow Condensed',Pretendard,sans-serif;font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted2);margin:0 0 4px}
.facts dd{margin:0;font-size:13.5px;line-height:1.5}
.facts div:last-child:nth-child(odd){grid-column:1/-1}
article section{margin:38px 0 0}
h2{font-family:'Black Han Sans',Pretendard,sans-serif;font-weight:400;font-size:22px;letter-spacing:-.01em;margin:0 0 12px;
  display:flex;align-items:center;gap:10px}
h2::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.16),transparent)}
p{margin:0 0 12px}
.syn{font-size:15.5px;color:#e4e2dc}
ol.pts{list-style:none;margin:0;padding:0;display:grid;gap:14px;counter-reset:pt}
ol.pts li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:12px;background:rgba(255,255,255,.028);
  border:1px solid var(--line2);border-radius:12px;padding:14px 15px}
ol.pts li i{font-family:'Barlow Condensed',sans-serif;font-style:normal;font-size:22px;line-height:1.2;color:var(--gold);letter-spacing:.02em}
ol.pts li span{font-size:14.5px;color:#ddd9d2}
.cast{display:flex;flex-wrap:wrap;gap:7px;margin:0;padding:0;list-style:none}
.cast li{font-size:12.5px;color:#d5d2cb;background:rgba(255,255,255,.05);border:1px solid var(--line2);border-radius:999px;padding:5px 11px}
.trailer{display:block;position:relative;border:1px solid var(--line);border-radius:14px;overflow:hidden;text-decoration:none;background:#08080b}
.trailer img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;opacity:.92;transition:opacity .2s}
.trailer:hover img{opacity:1}
.trailer .play{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
  background:linear-gradient(180deg,rgba(11,11,15,.16),rgba(11,11,15,.6))}
.trailer .play b{width:64px;height:64px;border-radius:50%;background:rgba(229,9,20,.95);display:flex;align-items:center;justify-content:center;
  font-size:22px;color:#fff;box-shadow:0 12px 34px rgba(229,9,20,.45)}
.trailer .play span{font-size:12.5px;font-weight:700;letter-spacing:.02em;background:rgba(11,11,15,.72);padding:6px 12px;border-radius:999px}
.trstats{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:12px 0 0;font-size:12px;color:var(--muted)}
.trstats b{color:var(--text);font-family:'Barlow Condensed',sans-serif;font-size:15px;letter-spacing:.02em}
.trstats .src{color:var(--muted2);font-size:11px}
.goods{display:grid;gap:10px}
.good{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;
  border:1px solid var(--line2);border-radius:12px;padding:13px 14px;background:rgba(255,255,255,.025)}
.good .gname{font-size:13.5px;font-weight:700;margin:0 0 4px;line-height:1.45}
.good .gwhy{font-size:12.5px;color:var(--muted);margin:0 0 7px;line-height:1.55}
.good .gmeta{display:flex;gap:8px;align-items:center;font-size:11.5px;color:var(--muted2)}
.store{font-family:'Barlow Condensed',sans-serif;font-size:10px;letter-spacing:.14em;text-transform:uppercase;padding:2px 6px;border-radius:3px;background:rgba(255,255,255,.1);color:#ddd}
.store.amz{background:rgba(232,195,122,.18);color:var(--gold)}
.golink{flex:0 0 auto;font-size:12px;font-weight:700;text-decoration:none;border:1px solid var(--line);border-radius:999px;
  padding:8px 13px;white-space:nowrap;background:rgba(255,255,255,.05)}
.golink:hover{border-color:rgba(255,255,255,.32)}
.affnote{font-size:11px;color:var(--muted2);margin:10px 0 0;line-height:1.6}
.rel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.rel a,.relcard{display:block;text-decoration:none;border:1px solid var(--line2);border-radius:12px;overflow:hidden;background:rgba(255,255,255,.025);transition:transform .2s,border-color .2s}
.rel a:hover,.relcard:hover{transform:translateY(-2px);border-color:rgba(255,255,255,.26)}
.rel img,.relcard img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:#08080b}
.rel .rt,.relcard .rt{padding:10px 11px 12px}
.rel .rt b,.relcard .rt b{display:block;font-size:13.5px;line-height:1.35;margin:0 0 5px;color:var(--text)}
.rel .rt span,.relcard .rt span{display:block;font-family:'Barlow Condensed',Pretendard,sans-serif;font-size:10.5px;letter-spacing:.08em;
  color:var(--muted2);text-transform:uppercase}
.cta{margin:34px 0 0;border:1px solid var(--line);border-radius:14px;padding:16px 17px;background:rgba(229,9,20,.07);display:grid;gap:10px}
.cta p{margin:0;font-size:13.5px;color:#e2ded6}
.cta a{display:inline-block;width:fit-content;font-size:13px;font-weight:700;text-decoration:none;background:var(--red);color:#fff;
  padding:10px 16px;border-radius:999px;box-shadow:0 8px 24px rgba(229,9,20,.35)}
footer{margin-top:44px;padding-top:18px;border-top:1px solid var(--line2);color:var(--muted2);font-size:11.5px;line-height:1.75}
footer b{color:var(--muted);font-weight:600}
footer a{color:var(--muted);text-decoration:none;border-bottom:1px solid transparent}
footer a:hover{border-bottom-color:rgba(255,255,255,.35)}
.footnav{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:12px;padding-top:12px;border-top:1px solid var(--line2)}
.hubgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:20px 0 0;align-items:start}
@media(min-width:640px){
  .facts{grid-template-columns:repeat(3,minmax(0,1fr))}
  .rel{grid-template-columns:repeat(4,minmax(0,1fr))}
  .hubgrid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(min-width:900px){
  article{max-width:880px}
  h1{font-size:50px}
}
@media(max-width:520px){
  /* 좁은 화면에서는 배지가 두 줄로 접히므로, 썸네일에 박힌 글자가 비치지 않게 그라데이션을 더 짙게 */
  .hero .shade{background:linear-gradient(180deg,rgba(11,11,15,.02) 24%,rgba(11,11,15,.86) 66%,rgba(11,11,15,.97))}
  .hero .badges{gap:6px;bottom:12px;left:12px;right:12px}
}
@media(max-width:420px){
  .wrap{padding:0 14px}
  .good{grid-template-columns:minmax(0,1fr)}
  .good .golink{width:fit-content}
  .facts div{padding:11px 12px}
  .rel .rt b{font-size:12.5px}
}
`;

/* ─────────────── 에디터 보강 노트 (검색 노출 상위 6편만) ───────────────
   EDITORIAL_NOTES(scripts/editorial-notes.mjs)에 있는 슬러그에만 섹션과 전용 CSS를 붙입니다.
   다른 작품 페이지에는 아무것도 더하지 않아, 다른 페이지 HTML은 그대로(바이트 동일) 남습니다. */
const NOTE_CSS = `.ednote ol.pts li span b{display:block;color:#fff;font-size:15px;line-height:1.5;margin:0 0 4px}
.rel.also3{grid-template-columns:repeat(2,minmax(0,1fr))}
.rel.also3 .rt .why{display:block;font-style:normal;font-family:Pretendard,-apple-system,"Apple SD Gothic Neo",system-ui,sans-serif;font-size:12px;letter-spacing:-.01em;text-transform:none;color:#c9c6c0;line-height:1.55;margin-top:5px}
@media(min-width:640px){.rel.also3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.faq details{border:1px solid rgba(255,255,255,.09);border-radius:12px;padding:12px 14px;background:rgba(255,255,255,.025);margin:0 0 8px}
.faq summary{cursor:pointer;font-size:14.5px;font-weight:700;color:#fff;line-height:1.5}
.faq details p{margin:8px 0 0;font-size:13.5px;line-height:1.7;color:#d9d7d2}`;
const noteOf = (item, lang) => {
  const row = EDITORIAL_NOTES[slugOf(item)];
  return row && row[lang] ? row[lang] : null;
};

/* ─────────────── 머리말 ─────────────── */
function head({ lang, title, desc, canonical, altKo, altEn, ogImage, ogType, jsonld, extraCss }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="ko" href="${altKo}">
<link rel="alternate" hreflang="en" href="${altEn}">
<link rel="alternate" hreflang="x-default" href="${altKo}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="PICKLIST">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="720">
<meta property="og:locale" content="${lang === "ko" ? "ko_KR" : "en_US"}">
<meta property="og:locale:alternate" content="${lang === "ko" ? "en_US" : "ko_KR"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogImage}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%23E50914'/%3E%3Ctext x='32' y='46' font-family='Helvetica,Arial' font-size='38' font-weight='bold' fill='%23fff' text-anchor='middle'%3EP%3C/text%3E%3C/svg%3E">
<style>${CSS}</style>${extraCss ? `
<style>${extraCss}</style>` : ""}
<script type="application/ld+json">${jsonld}</script>
<!-- Vercel Web Analytics (Hobby 무료 · 월 5만 이벤트) -->
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>`;
}

function masthead(lang, root, langHref, langLabel) {
  return `<header class="mast">
  <a class="brand" href="${root}">
    <span class="mark" aria-hidden="true"></span>
    <span><b>PICKLIST</b><small>${lang === "ko" ? "넷플릭스 · 디즈니+ · 티빙 · 극장" : "Netflix · Disney+ · TVING · Theatres"}</small></span>
  </a>
  <a class="lang" href="${langHref}" hreflang="${lang === "ko" ? "en" : "ko"}">${langLabel}</a>
</header>`;
}

/* ─────────────── 작품 페이지 ─────────────── */
function buildPick(item, lang) {
  const L = item[lang];
  const slug = slugOf(item);
  const plat = platOf(item);
  const yt = ytOf(item);
  const vid = vidOf(item);
  const upDate = TRAILER_DATES[item.id] || null;
  const root = lang === "ko" ? "../../" : "../../../";
  const canonical = lang === "ko" ? `${ORIGIN}/pick/${slug}/` : `${ORIGIN}/pick/${slug}/en/`;
  const altKo = `${ORIGIN}/pick/${slug}/`;
  const altEn = `${ORIGIN}/pick/${slug}/en/`;
  const ogImage = `${ORIGIN}/posters/${item.poster}.jpg`;
  const rel = relatedTo(item, 4);
  const dl = dateLabel(item);
  const dText = item.dateISO
    ? dateText(item.dateISO, lang)
    : (item.status === "production" ? (lang === "ko" ? "공개일 미정" : "Release date TBA") : monthText(item, lang));

  const T = lang === "ko"
    ? {
        date: dl.ko, platform: "플랫폼", genre: "장르", format: "형식·편수", maker: "연출·각본", area: "공개 지역", rate: "관람등급",
        syn: "줄거리", pts: "관전 포인트", cast: "출연", trailer: "공식 예고편", likes: "유튜브 좋아요",
        likeNone: "집계 전", watch: "유튜브에서 보기", goods: "어울리는 추천 아이템",
        goodsNote: "쿠팡·아마존 제휴 링크입니다. 구매 시 일정 수수료가 발생하며, 가격·재고는 확인 시점 기준으로 달라질 수 있습니다.",
        checkPrice: "가격 확인", goCp: "쿠팡에서 보기", goAmz: "아마존에서 보기",
        rel: "함께 볼 만한 작품", allTitles: "작품 전체",
        ctaP: `이 작품의 유저 좋아요·관람평과 전체 ${TITLES.length}편 순위는 PICKLIST 메인에서 볼 수 있습니다.`,
        ctaA: "PICKLIST 메인으로",
        noTrailer: "공식 예고편이 아직 공개되지 않았습니다. 공개되면 이 자리에 영상과 좋아요 수를 함께 올립니다.",
        src: "출처 · 유튜브 공식 예고편 페이지(실제 좋아요 수)",
        asOfWord: "기준", home: "PICKLIST", works: "작품", main: "메인", langLabel: "English",
        foot1: "<b>출처</b> · 넷플릭스 미디어센터(media.netflix.com)와 Netflix Tudum, 디즈니+ 코리아·티빙 공식 채널, 배급사 보도자료. 관람등급은 영상물등급위원회·플랫폼 공식 표기와 미국 등급(MPA·OTT)을 2026년 12월 17일 기준으로 정리했고, 확정 전 작품은 '미정'으로 표시합니다. 공개일·출연·연출 정보도 같은 기준입니다.",
        foot2: "<b>고지</b> · 예고편은 작품의 공식 배급 채널 영상만 연결했습니다. 상품 링크는 쿠팡·아마존 제휴 링크입니다.",
        headWord: "작품 페이지"
      }
    : {
        date: dl.en, platform: "Platform", genre: "Genre", format: "Format", maker: "Direction & writing", area: "Availability", rate: "Rating (Korea / US)",
        syn: "Synopsis", pts: "Why it's worth watching", cast: "Cast", trailer: "Official trailer", likes: "YouTube likes",
        likeNone: "Not collected yet", watch: "Watch on YouTube", goods: "What to pair it with",
        goodsNote: "Coupang and Amazon affiliate links. We may earn a commission; prices and stock change.",
        checkPrice: "Check price", goCp: "View on Coupang", goAmz: "View on Amazon",
        rel: "Watch next", allTitles: "All titles",
        ctaP: `User likes, reviews and the full ranking of all ${TITLES.length} titles live on the PICKLIST home page.`,
        ctaA: "Back to PICKLIST",
        noTrailer: "No official trailer has been released yet. The video and its like count will appear here once it is.",
        src: "Source · the official trailer's YouTube page (real like counts)",
        asOfWord: "as of", home: "PICKLIST", works: "Titles", main: "Home", langLabel: "한국어",
        foot1: "<b>Sources</b> · Netflix Media Center and Tudum, the official Disney+ Korea and TVING channels, distributor releases. Age ratings follow KMRB, platform pages and US ratings (MPA / Netflix / Disney+), checked Dec 17, 2026; titles still awaiting a rating are marked TBD. Dates, cast and credits verified Dec 17, 2026.",
        foot2: "<b>Disclosure</b> · Trailers link only to each title's official channel. Product links are Coupang and Amazon affiliate links.",
        headWord: "Title page"
      };

  const kindW = kindWord(item, lang);
  const titleTag = lang === "ko"
    ? `${L.title} ${item.dateISO ? shortDate(item.dateISO, "ko") + " " + (plat === "theater" ? "개봉" : "공개") : monthText(item, "ko")} · 줄거리·출연·예고편 (${platName(plat, "ko")}) — PICKLIST`
    : `${L.title} — release date, cast and trailer (${platName(plat, "en")}) | PICKLIST`;

  const verb = plat === "theater" ? (lang === "ko" ? "개봉" : "in cinemas") : (lang === "ko" ? "공개" : "streaming");
  const makerLead = (L.maker || "").split(/[,(]/)[0].trim();
  const castLead = (L.cast || []).slice(0, 2).join(lang === "ko" ? "·" : " and ");
  const likesTxt = yt.likes == null ? "" : `${nf(yt.likes, lang)}`;
  const descRaw = lang === "ko"
    ? `${L.title}, ${dText} ${platName(plat, "ko")} ${verb}. ${makerLead} 연출, ${castLead} 출연. ${L.genre}. 줄거리·관전 포인트 3가지·공식 예고편${likesTxt ? `(유튜브 좋아요 ${likesTxt})` : ""}까지 PICKLIST가 정리했습니다.`
    : `${L.title} — ${item.dateISO ? dText : "release date TBA"}, ${platName(plat, "en")}. ${L.genre}. ${castLead} star. Synopsis, cast and the official trailer${likesTxt ? ` (${likesTxt} YouTube likes)` : ""}.`;
  const desc = trimWords(descRaw, lang === "ko" ? 158 : 172);

  const jsonld = JSON.stringify(buildJsonLd(item, lang, { canonical, altKo, altEn, ogImage, upDate })).replace(/</g, "\\u003c");

  /* 에디터 보강 노트 — 해당 6편에만 */
  const note = noteOf(item, lang);
  const notePoints = note
    ? "\n    <section class=\"ednote\">\n      <h2>" + esc(note.deepTitle) + "</h2>\n      <ol class=\"pts\">" +
      note.points.map((p, i) => `<li><i>0${i + 1}</i><span><b>${esc(p.h)}</b>${esc(p.t)}</span></li>`).join("") +
      "</ol>\n    </section>"
    : "";
  const noteAlsoCards = note ? note.also.map((a) => {
    const x = TITLES.find((t) => SLUGS[t.id] === a.slug);
    if (!x) return "";
    const rl = x[lang];
    const href = lang === "ko" ? `../${a.slug}/` : `../../${a.slug}/en/`;
    const altTail = lang === "ko" ? "공식 예고편 이미지" : "official trailer still";
    return `<a href="${href}">
      <img src="${root}posters/${x.poster}-640.jpg" alt="${esc(rl.title)} — ${altTail}" width="640" height="360" loading="lazy" decoding="async">
      <span class="rt"><b>${esc(rl.title)}</b><span>${esc(platName(platOf(x), lang))} · ${esc(listDate(x, lang))} · ${esc(rateBadgeOf(x, lang).text)}</span><i class="why">${esc(a.why)}</i></span>
    </a>`;
  }).join("") : "";
  const noteAlso = note
    ? `\n    <section class="notealso">\n      <h2>${esc(note.alsoTitle)}</h2>\n      <div class="rel also3">${noteAlsoCards}</div>\n    </section>`
    : "";
  const noteFaqItems = note ? note.faq.map((f, i) =>
    `<details${i === 0 ? " open" : ""}>\n        <summary>${esc(f.q)}</summary>\n        <p>${esc(f.a)}</p>\n      </details>`).join("\n      ") : "";
  const noteFaq = note
    ? `\n    <section class="faq" id="faq">\n      <h2>${esc(note.faqTitle)}</h2>\n      ${noteFaqItems}\n    </section>`
    : "";

  const ptItems = L.pts.map((p, i) => `<li><i>0${i + 1}</i><span>${esc(p)}</span></li>`).join("");
  const cast = L.cast.map((c) => `<li>${esc(c)}</li>`).join("");

  const goods = (L.products || []).slice(0, 2) // P1: 제휴 아이템은 최대 2개까지만
    .sort((a, b) => (a.store === "coupang" ? 0 : 1) - (b.store === "coupang" ? 0 : 1))
    .map((p) => {
      const href = p.store === "coupang"
        ? "https://www.coupang.com/np/search?q=" + encodeURIComponent(p.q)
        : p.url;
      return `<div class="good">
        <div>
          <p class="gname">${esc(p.name)}</p>
          <p class="gwhy">${esc(p.why)}</p>
          <div class="gmeta"><span class="store ${p.store === "amazon" ? "amz" : "cp"}">${p.store === "amazon" ? "AMAZON" : "COUPANG"}</span><span>${esc(p.price || T.checkPrice)}</span></div>
        </div>
        <a class="golink" href="${esc(href)}" target="_blank" rel="sponsored nofollow noopener">${p.store === "amazon" ? T.goAmz : T.goCp} ↗</a>
      </div>`;
    }).join("");

  const relCards = rel.map((x) => {
    const rl = x[lang];
    // EN 페이지는 /pick/<slug>/en/ 이므로 한 단계 더 올라가야 합니다.
    return `<a href="${lang === "ko" ? `../${slugOf(x)}/` : `../../${slugOf(x)}/en/`}">
      <img src="${root}posters/${x.poster}-640.jpg" alt="${esc(rl.title)} — ${lang === "ko" ? "공식 예고편 이미지" : "official trailer still"}" width="640" height="360" loading="lazy" decoding="async">
      <span class="rt"><b>${esc(rl.title)}</b><span>${esc(platName(platOf(x), lang))} · ${esc(listDate(x, lang))} · ${esc(rateBadgeOf(x, lang).text)}</span></span>
    </a>`;
  }).join("");

  const trailerBlock = vid
    ? `<a class="trailer" href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener">
        <img src="${root}posters/${item.poster}.jpg" alt="${esc(item.trailer && item.trailer[lang] ? item.trailer[lang] : L.title + " trailer")}" width="1280" height="720" loading="lazy" decoding="async">
        <span class="play"><b aria-hidden="true">▶</b><span>${T.watch}</span></span>
      </a>
      <p class="trstats">
        <span>${T.likes} <b>${yt.likes == null ? T.likeNone : nf(yt.likes, lang)}</b></span>
        ${yt.updatedAt ? `<span class="src">${T.asOfWord} ${esc(asOf(yt.updatedAt, lang))}</span>` : ""}
        <span class="src">${T.src}</span>
      </p>`
    : `<p class="syn">${T.noTrailer}</p>`;

  return `${head({
    lang, title: titleTag, desc, canonical, altKo, altEn, ogImage,
    ogType: item.kind === "movie" ? "video.movie" : "video.tv_show", jsonld,
    extraCss: note ? NOTE_CSS : null,
  })}
<body>
${masthead(lang, root, lang === "ko" ? "en/" : "../", T.langLabel)}
<div class="wrap">
  <nav class="crumb" aria-label="${lang === "ko" ? "현재 위치" : "Breadcrumb"}">
    <a href="${root}">${T.home}</a><i aria-hidden="true">›</i>
    <a href="${lang === "ko" ? "../" : "../../en/"}">${T.works}</a><i aria-hidden="true">›</i>
    <span>${esc(L.title)}</span>
  </nav>

  <article>
    <div class="hero">
      <img src="${root}posters/${item.poster}.jpg" alt="${esc(L.title)} — ${lang === "ko" ? "공식 예고편 이미지" : "official trailer still"}" width="1280" height="720" fetchpriority="high" decoding="async">
      <div class="shade" aria-hidden="true"></div>
      <div class="badges">
        <span class="badge ${plat}">${platTag(plat, lang)}</span>
        ${rateBadgeHTML(item, lang)}
        <span class="badge plain">${esc(dText)}</span>
        <span class="badge plain">${esc(statusText(item, lang))}</span>
        <span class="badge plain">${esc(kindW)}</span>
        ${item.anim ? `<span class="badge plain">${lang === "ko" ? "애니메이션" : "Animation"}</span>` : ""}
      </div>
    </div>

    <div class="h1block">
      <h1>${esc(L.title)}</h1>
      <p class="sub">${esc(L.sub)}</p>
      <p class="lead">${esc(L.genre)} · ${esc(L.runtime)}</p>
    </div>

    <dl class="facts">
      <div><dt>${T.date}</dt><dd>${esc(dText)}</dd></div>
      <div><dt>${T.platform}</dt><dd>${esc(platName(plat, lang))}</dd></div>
      <div><dt>${T.genre}</dt><dd>${esc(L.genre)}</dd></div>
      <div><dt>${T.format}</dt><dd>${esc(L.runtime)}</dd></div>
      <div><dt>${T.maker}</dt><dd>${esc(L.maker)}</dd></div>
      <div><dt>${T.area}</dt><dd>${esc(ctyText(item, lang))}</dd></div>
      <div><dt>${T.rate}</dt><dd>${esc(rateDetail(item, lang))}</dd></div>
    </dl>

    <section>
      <h2>${T.syn}</h2>
      <p class="syn">${esc(L.syn)}</p>
    </section>

    <section>
      <h2>${T.pts}</h2>
      <ol class="pts">${ptItems}</ol>
    </section>${notePoints}

    <section>
      <h2>${T.cast}</h2>
      <ul class="cast">${cast}</ul>
    </section>

    <section>
      <h2>${T.trailer}</h2>
      ${trailerBlock}
    </section>

    <section>
      <h2>${T.goods}</h2>
      <div class="goods">${goods}</div>
      <p class="affnote">${T.goodsNote}</p>
    </section>

    <section>
      <h2>${T.rel}</h2>
      <div class="rel">${relCards}</div>
    </section>${noteAlso}
${noteFaq}
    <div class="cta">
      <p>${T.ctaP}</p>
      <a href="${root}">${T.ctaA} →</a>
    </div>
  </article>

  <footer>
    <p>${T.foot1}</p>
    <p>${T.foot2}</p>
    <nav class="footnav" aria-label="${lang === "ko" ? "사이트 안내" : "Site information"}">
      <a href="${root}">${T.main}</a>
      <a href="${lang === "ko" ? "../" : "../../en/"}">${T.allTitles}</a>
      <a href="${root}about.html">${lang === "ko" ? "소개" : "About"}</a>
      <a href="${root}guide/">${lang === "ko" ? "에디터 가이드" : "Editor guides"}</a>
      <a href="${root}terms.html">${lang === "ko" ? "이용약관" : "Terms"}</a>
      <a href="${root}privacy.html">${lang === "ko" ? "개인정보처리방침" : "Privacy"}</a>
      <a href="${root}contact.html">${lang === "ko" ? "문의" : "Contact"}</a>
    </nav>
  </footer>
</div>
</body>
</html>
`;
}

function trimWords(s, max) {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  // 문장이 끝나는 자리가 뒤쪽에 있으면 거기서 자릅니다(잘린 문장이 남지 않게).
  const dot = cut.lastIndexOf(". ");
  if (dot > max * 0.55) return cut.slice(0, dot + 1);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[.,·、\s]+$/, "") + "…";
}

function buildJsonLd(item, lang, { canonical, altKo, altEn, ogImage, upDate }) {
  const L = item[lang];
  const plat = platOf(item);
  const yt = ytOf(item);
  const vid = vidOf(item);
  const type = item.kind === "movie" ? "Movie" : "TVSeries";
  const graph = [];

  const entity = {
    "@type": type,
    "@id": canonical + "#title",
    name: L.title,
    alternateName: lang === "ko" ? L.sub : undefined,
    url: canonical,
    inLanguage: lang === "ko" ? "ko-KR" : "en-US",
    description: L.syn,
    image: ogImage,
    genre: L.genre.split("·").map((s) => s.trim()).filter(Boolean),
    actor: L.cast.map((c) => ({ "@type": "Person", name: c })),
    isPartOf: { "@type": "WebSite", name: "PICKLIST", url: ORIGIN + "/" },
    publisher: { "@type": "Organization", name: "PICKLIST", url: ORIGIN + "/" },
  };
  // 공개된 작품만 datePublished. 개봉 전 작품은 날짜를 사실과 다르게 넣지 않습니다.
  if (item.status === "released" && item.dateISO) entity.datePublished = item.dateISO;
  // 관람등급(확인된 것만). 미정 작품은 넣지 않습니다.
  {
    const rr = ratingOf(item);
    const cr = [];
    if (rr.kr) cr.push((rr.kr === "all" ? "전체관람가" : rr.kr.replace("+", "세 이상 관람가")) + " (KR)");
    if (rr.us) cr.push(rr.us + " (US)");
    if (cr.length) entity.contentRating = cr.join(" / ");
  }
  if (vid) {
    entity.trailer = {
      "@type": "VideoObject",
      name: (item.trailer && item.trailer[lang]) || L.title + " — official trailer",
      description: trimWords(L.syn, 120),
      thumbnailUrl: [ogImage],
      url: `https://www.youtube.com/watch?v=${vid}`,
      embedUrl: `https://www.youtube.com/embed/${vid}`,
      inLanguage: lang === "ko" ? "ko-KR" : "en-US",
    };
    // 날짜만 알기 때문에 시각은 00:00(KST)로 둡니다 — Search Console이 요구하는 시간대 포함 형식.
    if (upDate) entity.trailer.uploadDate = `${upDate}T00:00:00+09:00`;
    if (yt.likes != null) {
      entity.trailer.interactionStatistic = {
        "@type": "InteractionCounter",
        interactionType: "https://schema.org/LikeAction",
        userInteractionCount: yt.likes,
      };
    }
  }
  graph.push(entity);

  graph.push({
    "@type": "BreadcrumbList",
    "@id": canonical + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "PICKLIST", item: ORIGIN + "/" },
      { "@type": "ListItem", position: 2, name: lang === "ko" ? "작품" : "Titles", item: lang === "ko" ? ORIGIN + "/pick/" : ORIGIN + "/pick/en/" },
      { "@type": "ListItem", position: 3, name: L.title, item: canonical },
    ],
  });

  graph.push({
    "@type": "WebPage",
    "@id": canonical + "#page",
    url: canonical,
    name: L.title,
    inLanguage: lang === "ko" ? "ko-KR" : "en-US",
    isPartOf: { "@type": "WebSite", name: "PICKLIST", url: ORIGIN + "/" },
  });

  /* 에디터 보강 노트가 있는 6편은 FAQPage 구조화 데이터도 함께 */
  const note = noteOf(item, lang);
  if (note) {
    graph.push({
      "@type": "FAQPage",
      "@id": canonical + "#faq",
      inLanguage: lang === "ko" ? "ko-KR" : "en-US",
      mainEntity: note.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/* ─────────────── 전체 목록 페이지 ─────────────── */
function buildHub(lang) {
  const root = lang === "ko" ? "../" : "../../";
  const canonical = lang === "ko" ? `${ORIGIN}/pick/` : `${ORIGIN}/pick/en/`;
  const altKo = `${ORIGIN}/pick/`;
  const altEn = `${ORIGIN}/pick/en/`;
  const ogImage = `${ORIGIN}/posters/doomsday.jpg`;
  const T = lang === "ko"
    ? { h1: "작품별 페이지", sub: `PICKLIST에 실린 ${TITLES.length}편을 작품마다 한 페이지로 정리했습니다. 공개일·출연·줄거리·관전 포인트·공식 예고편·추천 아이템을 한 번에 볼 수 있습니다.`, all: "작품 전체", main: "메인", langLabel: "English", title: `작품별 페이지 ${TITLES.length}편 — 공개일·출연·예고편 | PICKLIST`, desc: `PICKLIST가 정리한 넷플릭스·디즈니+·티빙·극장 기대작 ${TITLES.length}편의 작품별 페이지 목록. 작품마다 공개일, 출연진, 줄거리, 관전 포인트 3가지, 공식 예고편과 유튜브 좋아요 수, 어울리는 추천 아이템을 담았습니다.` }
    : { h1: "Every title", sub: `All ${TITLES.length} titles on PICKLIST, one page each — release date, cast, synopsis, three reasons to watch, the official trailer and what to pair it with.`, all: "All titles", main: "Home", langLabel: "한국어", title: `All ${TITLES.length} titles — release dates, cast and trailers | PICKLIST`, desc: "Every Netflix, Disney+, TVING and theatrical title on PICKLIST, one page each: release date, cast, synopsis, three reasons to watch, the official trailer with real YouTube likes, and viewing companions." };

  const cards = TITLES.map((x) => {
    const L = x[lang];
    const href = lang === "ko" ? `${slugOf(x)}/` : `../${slugOf(x)}/en/`;
    return `<a class="relcard" href="${href}">
      <img src="${root}posters/${x.poster}-640.jpg" alt="${esc(L.title)} — ${lang === "ko" ? "공식 예고편 이미지" : "official trailer still"}" width="640" height="360" loading="lazy" decoding="async">
      <span class="rt"><b>${esc(L.title)}</b><span>${esc(platName(platOf(x), lang))} · ${esc(listDate(x, lang))} · ${esc(rateBadgeOf(x, lang).text)}</span></span>
    </a>`;
  }).join("");

  const jsonld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: T.title,
    url: canonical,
    inLanguage: lang === "ko" ? "ko-KR" : "en-US",
    isPartOf: { "@type": "WebSite", name: "PICKLIST", url: ORIGIN + "/" },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: TITLES.length,
      itemListElement: TITLES.map((x, i) => ({
        "@type": "ListItem", position: i + 1, name: x[lang].title,
        url: lang === "ko" ? `${ORIGIN}/pick/${slugOf(x)}/` : `${ORIGIN}/pick/${slugOf(x)}/en/`,
      })),
    },
  }).replace(/</g, "\\u003c");

  return `${head({ lang, title: T.title, desc: T.desc, canonical, altKo, altEn, ogImage, ogType: "website", jsonld })}
<body>
${masthead(lang, root, lang === "ko" ? "en/" : "../", T.langLabel)}
<div class="wrap">
  <nav class="crumb" aria-label="${lang === "ko" ? "현재 위치" : "Breadcrumb"}">
    <a href="${root}">PICKLIST</a><i aria-hidden="true">›</i><span>${T.all}</span>
  </nav>
  <article>
    <h1>${T.h1}</h1>
    <p class="lead">${T.sub}</p>
    <div class="hubgrid">${cards}</div>
    <div class="cta"><p>${lang === "ko" ? "작품별 페이지에는 공식 예고편의 실제 유튜브 좋아요 수와 함께, 메인에서 남긴 관람평으로 이어지는 링크가 있습니다." : "Each title page carries the trailer's real YouTube like count and a link back to the reviews on the main page."}</p><a href="${root}">${lang === "ko" ? "PICKLIST 메인으로" : "Back to PICKLIST"} →</a></div>
  </article>
  <footer>
    <p>${lang === "ko" ? "<b>출처</b> · 넷플릭스 미디어센터·Tudum, 디즈니+ 코리아·티빙 공식 채널, 배급사 보도자료. 2026년 12월 13일 확인 기준." : "<b>Sources</b> · Netflix Media Center and Tudum, official Disney+ Korea and TVING channels, distributor releases. Verified Dec 12, 2026."}</p>
    <nav class="footnav" aria-label="${lang === "ko" ? "사이트 안내" : "Site information"}">
      <a href="${root}">${T.main}</a>
      <a href="${root}about.html">${lang === "ko" ? "소개" : "About"}</a>
      <a href="${root}guide/">${lang === "ko" ? "에디터 가이드" : "Editor guides"}</a>
      <a href="${root}terms.html">${lang === "ko" ? "이용약관" : "Terms"}</a>
      <a href="${root}privacy.html">${lang === "ko" ? "개인정보처리방침" : "Privacy"}</a>
      <a href="${root}contact.html">${lang === "ko" ? "문의" : "Contact"}</a>
    </nav>
  </footer>
</div>
</body>
</html>
`;
}

/* ─────────────── 파일 쓰기(바뀐 것만) ─────────────── */
const oldSitemapPath = path.join(ROOT, "sitemap.xml");
const oldSitemap = fs.existsSync(oldSitemapPath) ? fs.readFileSync(oldSitemapPath, "utf8") : "";
const oldLastmod = {};
for (const m of oldSitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
  oldLastmod[m[1]] = m[2];
}

const written = [];
const lastmod = {};
function writePage(relPath, content, url) {
  const abs = path.join(ROOT, relPath);
  const prev = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
  const changed = prev !== content;
  if (changed) {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
    written.push(relPath);
    lastmod[url] = TODAY;
  } else {
    lastmod[url] = oldLastmod[url] || TODAY;
  }
  return changed;
}

const pickUrls = [];
for (const item of TITLES) {
  const slug = slugOf(item);
  writePage(`pick/${slug}/index.html`, buildPick(item, "ko"), `${ORIGIN}/pick/${slug}/`);
  writePage(`pick/${slug}/en/index.html`, buildPick(item, "en"), `${ORIGIN}/pick/${slug}/en/`);
  pickUrls.push(`${ORIGIN}/pick/${slug}/`);
}
writePage("pick/index.html", buildHub("ko"), `${ORIGIN}/pick/`);
writePage("pick/en/index.html", buildHub("en"), `${ORIGIN}/pick/en/`);

/* ─────────────── index.html 안의 정적 목록(크롤러용) ───────────────
   카드는 JS로 그려지므로, 작품 페이지 32개로 가는 <a>는 index.html의 정적 목록에도 있어야 합니다. */
function syncStaticIndex() {
  const file = path.join(ROOT, "index.html");
  const src = fs.readFileSync(file, "utf8");
  const start = "<!-- pickindex:start -->", end = "<!-- pickindex:end -->";
  const i = src.indexOf(start), j = src.indexOf(end);
  if (i < 0 || j < 0) {
    console.warn("index.html에 pickindex 표시가 없어 정적 목록 갱신을 건너뜁니다.");
    return false;
  }
  const items = TITLES.map((x) =>
    `<li><a href="pick/${slugOf(x)}/"><b>${esc(x.ko.title)}</b><span>${esc(x.en.title)}</span></a></li>`).join("");
  /*
    표시 사이의 내용만 바꿉니다(사람이 쓴 나머지 HTML은 그대로).
  */
  const next = src.slice(0, i + start.length) + items + src.slice(j);
  if (next === src) return false;
  fs.writeFileSync(file, next);
  written.push("index.html (작품별 페이지 목록)");
  return true;
}
const mainChanged = syncStaticIndex();
/* index.html 안의 PICK_SLUG(카드 제목 → /pick/<슬러그>/ 링크)도 SLUGS 와 같은 값으로 맞춥니다.
   빠뜨리면 새 작품 카드의 제목이 작품 페이지로 이어지지 않습니다. */
function syncPickSlug() {
  const file = path.join(ROOT, "index.html");
  const src = fs.readFileSync(file, "utf8");
  const head = "const PICK_SLUG = {";
  const i = src.indexOf(head);
  if (i < 0) { console.warn("index.html에 PICK_SLUG가 없어 건너뜁니다."); return false; }
  const j = src.indexOf("\n};", i);
  if (j < 0) { console.warn("PICK_SLUG 끝을 찾지 못해 건너뜁니다."); return false; }
  const rows = TITLES.map((x) => `${x.id}:"${SLUGS[x.id]}"`);
  const lines = [];
  for (let k = 0; k < rows.length; k += 4) lines.push("  " + rows.slice(k, k + 4).join(", "));
  const body = head + "\n" + lines.join(",\n") + "\n};";
  const next = src.slice(0, i) + body + src.slice(j + 3);
  if (next === src) return false;
  fs.writeFileSync(file, next);
  written.push("index.html (PICK_SLUG 링크 사전)");
  return true;
}
const slugChanged = syncPickSlug();
lastmod[`${ORIGIN}/`] = mainChanged ? TODAY : (oldLastmod[`${ORIGIN}/`] || TODAY);

/* ─────────────── sitemap.xml ─────────────── */
const entries = [];
function urlEntry(loc, { changefreq, priority, ko, en }) {
  const lm = lastmod[loc] || oldLastmod[loc] || TODAY;
  const alts = ko && en
    ? `\n    <xhtml:link rel="alternate" hreflang="ko" href="${ko}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ko}"/>`
    : "";
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lm}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>${alts}\n  </url>`;
}

entries.push(urlEntry(`${ORIGIN}/`, { changefreq: "daily", priority: "1.0" }));
entries.push(urlEntry(`${ORIGIN}/pick/`, { changefreq: "daily", priority: "0.9", ko: `${ORIGIN}/pick/`, en: `${ORIGIN}/pick/en/` }));
for (const item of TITLES) {
  const slug = slugOf(item);
  entries.push(urlEntry(`${ORIGIN}/pick/${slug}/`, {
    changefreq: item.status === "released" ? "monthly" : "weekly",
    priority: "0.8",
    ko: `${ORIGIN}/pick/${slug}/`,
    en: `${ORIGIN}/pick/${slug}/en/`,
  }));
  entries.push(urlEntry(`${ORIGIN}/pick/${slug}/en/`, {
    changefreq: item.status === "released" ? "monthly" : "weekly",
    priority: "0.7",
    ko: `${ORIGIN}/pick/${slug}/`,
    en: `${ORIGIN}/pick/${slug}/en/`,
  }));
}
const policy = [
  ["about.html", "0.6", "monthly"],
  ["contact.html", "0.5", "monthly"],
  ["terms.html", "0.3", "yearly"],
  ["privacy.html", "0.3", "yearly"],
];
for (const [p, pr, cf] of policy) {
  entries.push(urlEntry(`${ORIGIN}/${p}`, { changefreq: cf, priority: pr }));
}
/* 에디터 가이드 (/guide/) — HTML을 직접 관리하는 해설 페이지. 사이트맵을 다시 만들 때도 빠지지 않게 여기에 적어 둡니다. */
const guides = [
  ["guide/", "0.8", "weekly"],
  ["guide/2027-first-half-ott-theater-guide/", "0.8", "monthly"],
  ["guide/2027-theater-anime-guide/", "0.8", "monthly"],
  ["guide/2027-january-releases/", "0.8", "monthly"],
  ["guide/2027-ott-pricing-guide/", "0.8", "monthly"],
];
for (const [p, pr, cf] of guides) {
  entries.push(urlEntry(`${ORIGIN}/${p}`, { changefreq: cf, priority: pr }));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
fs.writeFileSync(oldSitemapPath, sitemap);
written.push("sitemap.xml");

/* ─────────────── 결과 ─────────────── */
console.log(`작품 ${TITLES.length}편 · 페이지 ${TITLES.length * 2 + 2}개 · 사이트맵 URL ${entries.length}개`);
console.log(`바뀐 파일 ${written.length}개${written.length ? ":\n  " + written.join("\n  ") : " (없음)"}`);
