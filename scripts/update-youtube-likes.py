#!/usr/bin/env python3
"""
유튜브 공식 예고편의 실제 '좋아요' 수를 읽어 stats.json 을 갱신합니다.
(update-youtube-likes.mjs 와 같은 동작 — 이 실행 환경에는 node 가 없어 python3 판을 둡니다.)

- 대상 영상: stats.json 의 titles[작품ID].videoId (없으면 예고편 미공개로 건너뜀)
- 유튜브 시청 페이지의 좋아요 버튼 접근성 문구에서 숫자를 읽습니다.
    예) "like this video along with 547 other people"
- 한 작품이 실패하면 그 작품의 이전 값을 그대로 두고 계속 진행합니다.
- 하나라도 실패하면 종료 코드 1
"""
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATS = ROOT / "stats.json"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36")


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


def parse_likes(html: str):
    m = re.search(r"like this video along with ([\d,]+) other people", html)
    if m:
        return int(m.group(1).replace(",", ""))
    m = re.search(r"like this video along with ([\d,]+) people", html)
    if m:
        return int(m.group(1).replace(",", ""))
    if re.search(r"like this video along with 1 person", html):
        return 1
    m = re.search(r'"likeCount"\s*:\s*"?(\d+)"?', html)
    if m:
        return int(m.group(1))
    return None


def fetch_likes(video_id: str):
    html = fetch_html(video_id)
    likes = parse_likes(html)
    if likes is not None:
        return likes
    m = re.search(r'"playabilityStatus"\s*:\s*\{\s*"status"\s*:\s*"([A-Z_]+)"', html)
    status = m.group(1) if m else None
    if status in ("ERROR", "UNPLAYABLE", "LOGIN_REQUIRED"):
        raise RuntimeError(f"재생 불가 상태({status}) — 영상 삭제·비공개이거나 차단됨")
    raise RuntimeError("좋아요 수를 찾지 못함(페이지 형식 변경 또는 차단 의심)")


def main() -> int:
    stats = json.loads(STATS.read_text(encoding="utf-8"))
    entries = [(k, v) for k, v in stats["titles"].items() if v and v.get("videoId")]
    updated, failed = 0, []

    for title_id, row in entries:
        likes = None
        for attempt in (1, 2):
            try:
                likes = fetch_likes(row["videoId"])
                break
            except Exception as err:  # noqa: BLE001
                print(f"[{title_id}] {row['videoId']} 시도 {attempt} 실패: {err}")
                if attempt == 1:
                    time.sleep(4)
                else:
                    failed.append(f"{title_id}({row['videoId']}): {err}")
        if likes is not None:
            changed = likes != row.get("likes")
            row["likes"] = likes
            row["updatedAt"] = time.strftime("%Y-%m-%dT%H:%M:%S.000Z", time.gmtime())
            print(f"[{title_id}] {row['videoId']} → {likes:,} 좋아요{' (변경)' if changed else ''}")
            updated += 1
        else:
            print(f"[{title_id}] 이전 값 유지: {row.get('likes')}")
        time.sleep(1.2)

    if updated:
        stats["updatedAt"] = time.strftime("%Y-%m-%dT%H:%M:%S.000Z", time.gmtime())
        STATS.write_text(json.dumps(stats, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"stats.json 갱신 완료 — {updated}/{len(entries)}편, updatedAt={stats['updatedAt']}")

    if failed:
        print("실패:\n- " + "\n- ".join(failed), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
