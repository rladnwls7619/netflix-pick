#!/usr/bin/env python3
"""
공식 예고편(유튜브)의 공개일을 읽어 scripts/pick-trailer-dates.json 에 저장합니다.

- 대상: stats.json 의 titles[작품ID].videoId 가 있는 영상
- 읽는 값: 시청 페이지의 "dateText" (예: "Nov 23, 2026", "Premiered Nov 23, 2026")
- 이미 값이 있는 작품은 건너뜁니다(수동 삭제하면 다시 읽습니다).
- VideoObject 구조화 데이터의 uploadDate 로만 씁니다.
"""
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATS = ROOT / "stats.json"
OUT = ROOT / "scripts" / "pick-trailer-dates.json"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36")

MONTHS = {m: i + 1 for i, m in enumerate(
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"])}


def fetch_html(video_id: str) -> str:
    url = f"https://www.youtube.com/watch?v={video_id}&hl=en&gl=US"
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
    })
    with urllib.request.urlopen(req, timeout=30) as res:
        if res.status != 200:
            raise RuntimeError(f"HTTP {res.status}")
        return res.read().decode("utf-8", "replace")


def parse_date(html: str):
    m = re.search(r'"dateText":\{"simpleText":"([^"]+)"', html)
    if not m:
        m = re.search(r'"publishDate":\{"simpleText":"([^"]+)"', html)
    if not m:
        return None
    text = m.group(1).replace("Premiered ", "").replace("Streamed live on ", "").strip()
    mm = re.search(r"([A-Z][a-z]{2}) (\d{1,2}), (\d{4})", text)
    if not mm:
        return None
    mon = MONTHS.get(mm.group(1))
    if not mon:
        return None
    return f"{mm.group(3)}-{mon:02d}-{int(mm.group(2)):02d}"


def main() -> int:
    stats = json.loads(STATS.read_text(encoding="utf-8"))
    existing = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    out = dict(existing)
    changed, failed = 0, []
    for title_id, row in stats["titles"].items():
        if not row or not row.get("videoId"):
            continue
        if out.get(title_id):
            continue
        vid = row["videoId"]
        try:
            date = parse_date(fetch_html(vid))
        except Exception as err:  # noqa: BLE001
            print(f"[{title_id}] {vid} 실패: {err}")
            failed.append(title_id)
            time.sleep(2)
            continue
        if not date:
            print(f"[{title_id}] {vid} 날짜를 찾지 못함")
            failed.append(title_id)
            continue
        out[title_id] = date
        changed += 1
        print(f"[{title_id}] {vid} → {date}")
        time.sleep(1)
    OUT.write_text(json.dumps(dict(sorted(out.items())), ensure_ascii=False, indent=2) + "\n",
                   encoding="utf-8")
    print(f"저장: {OUT} (새로 읽음 {changed}, 실패 {len(failed)})")
    return 1 if failed and not changed else 0


if __name__ == "__main__":
    sys.exit(main())
