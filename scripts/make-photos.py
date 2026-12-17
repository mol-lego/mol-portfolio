#!/usr/bin/env python3
"""
トップで使う写真を、幅ごとの WebP に書き出す。ビルドでは動かさない。写真を差し替えたときに手で回す。

    python3 scripts/make-photos.py

読むもの: 下の PHOTOS に書いた元の写真（src/assets/ 以下。元の写真は変えない）。
書くもの: src/assets/web/<名前>-<幅>.webp。ページでは src/app/photos.js の photoSrcSet(名前) で
          「<URL> <幅>w, …」の srcset にし、画面の幅と画素密度に合う 1 枚だけを読ませる。
必要なもの: Python 3 と Pillow（WebP の書き出しに対応したもの）。

なぜ幅ごとに分けるか（2026-12-17）
- 以前は 1x・2x の 2 枚だけで、画素密度 3 のスマホは 2x（冒頭の写真は 2800px・789KB）を読んでいた。
  遅い回線では冒頭の写真が 20 秒たっても出なかった。
- 幅の候補を並べると、幅 390px・画素密度 3 のスマホは 1200px の 1 枚（100KB 前後）を選ぶ。
- 元の写真より大きい幅は作らない。
"""

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "src" / "assets"
OUT_DIR = ASSETS / "web"
QUALITY = 82

CARD = (600, 900, 1200, 1800)

# 名前: (元の写真, 幅の候補)
PHOTOS = {
    "msqe1-hero": ("optimized/msqe1-hero@2x.jpg", (800, 1200, 1600, 2000, 2800)),
    "msqe2-card": ("optimized/msqe2-card@2x.jpg", CARD),
    "venice1-card": ("optimized/venice1-card@2x.jpg", CARD),
    "yasaka3-card": ("yasaka3.jpeg", CARD),
    "hawaii1-card": ("optimized/hawaii1-card@2x.jpg", CARD),
    "hospital-card": ("optimized/hospital-card@2x.jpg", CARD),
    "overpass-card": ("optimized/overpass-card@2x.jpg", (600, 933)),
    "castle-card": ("optimized/castle-card@2x.jpg", CARD),
    "dreamhouse-card": ("optimized/dreamhouse-card@2x.jpg", CARD),
    "ar": ("ar.png", (600, 900, 1200, 1938)),
    "profile": ("optimized/profile@2x.jpg", (128, 192, 288)),
}


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    for name, (src, widths) in PHOTOS.items():
        img = Image.open(ASSETS / src)
        img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
        for w in widths:
            if w > img.width:
                sys.exit(f"{name}: 幅 {w} は元の写真（{img.width}px）より大きい")
            h = round(img.height * w / img.width)
            out = OUT_DIR / f"{name}-{w}.webp"
            img.resize((w, h), Image.Resampling.LANCZOS).save(out, "WEBP", quality=QUALITY, method=6)
            size = out.stat().st_size
            total += size
            print(f"{out.relative_to(ROOT)}  {w}x{h}  {size / 1024:.0f}KB")
    print(f"計 {total / 1024:.0f}KB")


if __name__ == "__main__":
    main()
