#!/usr/bin/env python3
"""
projects/netflix-pick → apps/netflix-pick (미니앱 사본) 동기화

미니앱은 한 페이지와 그 폴더의 파일만 올릴 수 있고(jpg 80개 · 5120KB/파일 · 30720KB 합계),
네트워크를 쓰지 않습니다. 그래서 사본은 본 사이트와 두 가지가 다릅니다.

1. Vercel Web Analytics 스크립트를 뺍니다(미니앱에서는 404).
2. 포스터를 640px 한 장만 씁니다 — 50편 × 2장이면 80개 한도를 넘어 일부 카드가 빈 채로 나옵니다.
   페이지의 `${IMG}${item.poster}.jpg` 참조를 `-640.jpg` 로 바꾸고, 1280px 원본은 사본에서 지웁니다.

    python3 scripts/sync-app-copy.py

작품을 추가한 뒤(포스터를 posters/에 넣은 뒤) 이 스크립트를 한 번 돌리고
`mini-app update d79bfb5e-9111-4204-9cf6-98c956dc6641 --file apps/netflix-pick/index.html --seen <marker>`
를 실행합니다.
"""
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]          # projects/netflix-pick
WS = ROOT.parents[1]                                 # 작업 공간 루트
DST = WS / "apps" / "netflix-pick"

ANALYTICS = """<!-- Vercel Web Analytics (Hobby 무료 · 월 5만 이벤트) -->
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
"""


def main() -> int:
    if not DST.exists():
        raise SystemExit(f"미니앱 사본 폴더가 없습니다: {DST}")

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    html = html.replace(ANALYTICS, "")
    # 카드의 srcset(640/1280)을 걷어내고 640 한 장만 쓰게 합니다.
    html = re.sub(r'\s+srcset="[^"]*\$\{IMG\}[^"]*"', "", html)
    html = html.replace("${IMG}${item.poster}.jpg", "${IMG}${item.poster}-640.jpg")
    html = html.replace("${IMG}${it.poster}.jpg", "${IMG}${it.poster}-640.jpg")
    html = html.replace("${IMG}${x.poster}.jpg", "${IMG}${x.poster}-640.jpg")
    html = html.replace("posters/doomsday.jpg", "posters/doomsday-640.jpg")
    (DST / "index.html").write_text(html, encoding="utf-8")

    # 포스터는 640px만 복사하고, 사본에 남은 1280px 원본은 지웁니다.
    (DST / "posters").mkdir(exist_ok=True)
    for f in (ROOT / "posters").glob("*-640.jpg"):
        shutil.copy2(f, DST / "posters" / f.name)
    for f in (DST / "posters").glob("*.jpg"):
        if not f.name.endswith("-640.jpg"):
            f.unlink()

    for name in ("stats.json", "sitemap.xml", "README.md", "about.html", "privacy.html", "robots.txt"):
        src = ROOT / name
        if src.exists():
            shutil.copy2(src, DST / name)

    n = len(list((DST / "posters").glob("*.jpg")))
    print(f"동기화 완료 — {DST} (포스터 {n}장)")
    if n > 80:
        print("경고: 포스터가 80장을 넘어 일부가 미니앱에 올라가지 않습니다.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
