#!/usr/bin/env python3
"""
トップと作品詳細で使う写真を、幅ごとの WebP に書き出す。ビルドでは動かさない。写真を足したり差し替えたりしたときに手で回す。

    python3 scripts/make-photos.py            # まだない写真と、元の写真より古い写真だけを書き出す
    python3 scripts/make-photos.py --force    # 全部を書き出し直す

読むもの: 元の写真（src/assets/ 以下。元の写真は変えない）。
          - トップ: 下の PHOTOS に書いた写真
          - 作品詳細: src/assets/optimized/workdetail/*.jpg の全部と、WORK_EXTRA に書いた写真（AR の案内の絵）
書くもの: - トップ: src/assets/web/<名前>-<幅>.webp。ページでは src/app/photos.js の photoSrcSet(名前)
          - 作品詳細: src/assets/web/work/<名前>-<幅>.webp。名前は元のファイル名（msqe3.jpg → "msqe3"）。
            ページでは src/app/workPhotos.js の workPhotoSrcSet(名前)
          どちらも「<URL> <幅>w, …」の srcset にし、画面の幅と画素密度に合う 1 枚だけを読ませる。
必要なもの: Python 3 と Pillow（WebP の書き出しに対応したもの）。

なぜ幅ごとに分けるか（2026-12-17）
- 以前は 1x・2x の 2 枚だけで、画素密度 3 のスマホは 2x（冒頭の写真は 2800px・789KB）を読んでいた。
  遅い回線では冒頭の写真が 20 秒たっても出なかった。
- 幅の候補を並べると、幅 390px・画素密度 3 のスマホは 1200px の 1 枚（100KB 前後）を選ぶ。
- 元の写真より大きい幅は作らない。

作品詳細の写真（2026-12-18）
- 以前は 1800px の JPEG（1 枚 0.3〜1.0MB）と、AR の案内の PNG（2x で 1.1〜1.8MB）をそのまま読んでいた。
  遅い回線のスマホでは、作品ページを開くと 8MB を読み、主画像が出るまで 25 秒かかった。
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


# 作品詳細の写真（src/assets/optimized/workdetail/*.jpg）の幅の候補。元の写真（1600〜1800px）より大きい幅は外し、
# いちばん大きい 1 枚は元の写真の幅にする
WORK_DIR = "optimized/workdetail"
WORK_OUT_DIR = OUT_DIR / "work"
WORK_WIDTHS = (600, 900, 1200, 1800)

# 作品詳細で使う、workdetail/ の外の写真。名前: 元の写真
WORK_EXTRA = {
    "msqe-ar-card": "optimized/msqe-ar-card@2x.png",
    "venice-ar-card": "optimized/venice-ar-card@2x.png",
    "yasaka-ar-card": "optimized/yasaka-ar-card@2x.png",
    "hawaii-ar-card": "optimized/hawaii-ar-card@2x.png",
}


def work_photos() -> dict:
    photos = {}
    for src in sorted((ASSETS / WORK_DIR).glob("*.jpg")):
        photos[src.stem] = f"{WORK_DIR}/{src.name}"
    photos.update(WORK_EXTRA)
    return photos


def write(out_dir: Path, name: str, src: str, widths, force: bool) -> tuple[int, int]:
    """1 枚の写真を幅ごとに書き出す。戻り値は（書き出した枚数, 全部の幅の合計のバイト数）"""
    src_path = ASSETS / src
    img = None
    written = 0
    size_sum = 0
    for w in widths:
        out = out_dir / f"{name}-{w}.webp"
        if force or not out.exists() or out.stat().st_mtime < src_path.stat().st_mtime:
            if img is None:
                img = Image.open(src_path)
                img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
            if w > img.width:
                sys.exit(f"{name}: 幅 {w} は元の写真（{img.width}px）より大きい")
            h = round(img.height * w / img.width)
            img.resize((w, h), Image.Resampling.LANCZOS).save(out, "WEBP", quality=QUALITY, method=6)
            written += 1
            print(f"{out.relative_to(ROOT)}  {w}x{h}  {out.stat().st_size / 1024:.0f}KB")
        size_sum += out.stat().st_size
    return written, size_sum


def main() -> None:
    force = "--force" in sys.argv[1:]
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    WORK_OUT_DIR.mkdir(parents=True, exist_ok=True)
    written = 0
    total = 0
    for name, (src, widths) in PHOTOS.items():
        n, size = write(OUT_DIR, name, src, widths, force)
        written += n
        total += size
    for name, src in work_photos().items():
        with Image.open(ASSETS / src) as probe:
            src_width = probe.width
        widths = [w for w in WORK_WIDTHS if w < src_width] + [min(src_width, WORK_WIDTHS[-1])]
        n, size = write(WORK_OUT_DIR, name, src, widths, force)
        written += n
        total += size
    print(f"書き出した写真 {written} 枚。全体 {total / 1024 / 1024:.1f}MB")


if __name__ == "__main__":
    main()
