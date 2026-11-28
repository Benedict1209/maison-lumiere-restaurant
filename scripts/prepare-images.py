"""Prepare the demo's local WebP image set from Unsplash sources.

Usage: python scripts/prepare-images.py
Requires: Pillow, internet access.

Source photographs are used under the Unsplash License. See ATTRIBUTIONS.md.
The generated files in public/images are committed so the site has no runtime
image dependencies.
"""

from __future__ import annotations

import os
import time
import urllib.request
from io import BytesIO

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "images")
CACHE = os.path.join(
    os.environ.get("TEMP", os.path.join(ROOT, ".cache")), "maison-lumiere-src"
)

os.makedirs(OUT, exist_ok=True)
os.makedirs(CACHE, exist_ok=True)

# base name, Unsplash photo id, large w/h, small width, crop centering
ASSETS = [
    ("hero-dining", "photo-1414235077428-338989a2e8c0", 1600, 1200, 800, (0.5, 0.5)),
    ("hero-chef", "photo-1577219491135-ce391730fb2c", 800, 800, 400, (0.5, 0.42)),
    ("about-room", "photo-1550966871-3ed3cdb5ed0c", 1000, 1250, 600, (0.5, 0.5)),
    ("about-prep", "photo-1466637574441-749b8f19452f", 800, 800, 400, (0.5, 0.5)),
    ("menu-entrees", "photo-1504674900247-0877df9cc836", 1000, 1250, 600, (0.5, 0.5)),
    ("menu-plates", "photo-1600891964092-4316c288032e", 1000, 1250, 600, (0.58, 0.5)),
    ("menu-desserts", "photo-1565958011703-44f9829ba187", 1000, 1250, 600, (0.5, 0.5)),
    ("menu-drinks", "photo-1474722883778-792e7990302f", 1000, 1250, 600, (0.43, 0.5)),
    ("dish-steak", "photo-1600891964092-4316c288032e", 1200, 900, 600, (0.5, 0.5)),
    ("dish-pork", "photo-1432139555190-58524dae6a55", 1200, 900, 600, (0.5, 0.5)),
    ("dish-salmon", "photo-1519708227418-c8fd9a32b7a2", 1200, 900, 600, (0.5, 0.5)),
    ("gallery-table", "photo-1424847651672-bf20a4b0982b", 1600, 1000, 800, (0.5, 0.5)),
    ("gallery-chef", "photo-1577219491135-ce391730fb2c", 1000, 1250, 600, (0.46, 0.42)),
    ("gallery-dining", "photo-1552566626-52f8b828add9", 1200, 900, 600, (0.5, 0.5)),
    ("gallery-plants", "photo-1590846406792-0adc7f938f1d", 1200, 900, 600, (0.5, 0.5)),
    ("gallery-bar", "photo-1543007630-9710e4a00a20", 1000, 1250, 600, (0.5, 0.45)),
    ("gallery-panna", "photo-1488477181946-6428a0291777", 1000, 1250, 600, (0.5, 0.5)),
    ("gallery-cocktail", "photo-1514362545857-3bc16c4c7d1b", 1000, 1000, 500, (0.5, 0.5)),
    ("gallery-terrace", "photo-1559339352-11d035aa65de", 1600, 900, 800, (0.5, 0.5)),
    ("gallery-bread", "photo-1608198093002-ad4e005484ec", 1200, 900, 600, (0.5, 0.5)),
]

SOURCES = {
    "photo-1414235077428-338989a2e8c0": "Restaurant table / fine dining",
    "photo-1577219491135-ce391730fb2c": "Chef plating",
    "photo-1550966871-3ed3cdb5ed0c": "Dining room",
    "photo-1466637574441-749b8f19452f": "Prepared ingredients",
    "photo-1504674900247-0877df9cc836": "Charcuterie board",
    "photo-1600891964092-4316c288032e": "Steak frites",
    "photo-1565958011703-44f9829ba187": "Raspberry cake",
    "photo-1474722883778-792e7990302f": "Red wine",
    "photo-1432139555190-58524dae6a55": "Roasted pork chop",
    "photo-1519708227418-c8fd9a32b7a2": "Seared salmon",
    "photo-1590846406792-0adc7f938f1d": "Restaurant interior",
    "photo-1424847651672-bf20a4b0982b": "Shared table, overhead",
    "photo-1552566626-52f8b828add9": "Bistro dining room",
    "photo-1543007630-9710e4a00a20": "Bar and hanging glassware",
    "photo-1488477181946-6428a0291777": "Panna cotta",
    "photo-1514362545857-3bc16c4c7d1b": "Old fashioned cocktail",
    "photo-1559339352-11d035aa65de": "Restaurant terrace",
    "photo-1608198093002-ad4e005484ec": "Bread basket",
}


def download(photo_id: str) -> Image.Image:
    path = os.path.join(CACHE, f"{photo_id}.jpg")
    if not os.path.exists(path) or os.path.getsize(path) < 10_000:
        url = f"https://images.unsplash.com/{photo_id}?w=2000&q=90&fm=jpg&fit=max"
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(request, timeout=60) as response:
            data = response.read()
        with open(path, "wb") as handle:
            handle.write(data)
        time.sleep(0.2)
    return Image.open(path).convert("RGB")


def save_webp(image: Image.Image, path: str, quality: int = 82) -> None:
    image.save(path, "WEBP", quality=quality, method=6)


def fit(image: Image.Image, width: int, height: int, centering: tuple[float, float]) -> Image.Image:
    return ImageOps.fit(
        image,
        (width, height),
        method=Image.Resampling.LANCZOS,
        centering=centering,
    )


def build_assets() -> None:
    cache: dict[str, Image.Image] = {}

    for base, photo_id, width, height, small_width, centering in ASSETS:
        if photo_id not in cache:
            cache[photo_id] = download(photo_id)
        source = cache[photo_id]

        large = fit(source, width, height, centering)
        save_webp(large, os.path.join(OUT, f"{base}-{width}.webp"))

        small_height = round(height * (small_width / width))
        small = fit(source, small_width, small_height, centering)
        save_webp(small, os.path.join(OUT, f"{base}-{small_width}.webp"), quality=80)

        print(f"{base}: {width}x{height} + {small_width}x{small_height}")


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


def build_og_image() -> None:
    width, height = 1200, 630
    source = download("photo-1414235077428-338989a2e8c0")
    canvas = fit(source, width, height, (0.5, 0.5)).convert("RGBA")

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    for x in range(width):
        alpha = int(210 * (1 - x / width) + 55)
        draw.line([(x, 0), (x, height)], fill=(20, 16, 12, alpha))
    canvas = Image.alpha_composite(canvas, overlay)

    draw = ImageDraw.Draw(canvas)
    ivory = (250, 247, 242, 255)
    gold = (200, 165, 110, 255)
    muted = (238, 230, 218, 215)

    eyebrow_font = font(r"C:\Windows\Fonts\segoeui.ttf", 17)
    title_font = font(r"C:\Windows\Fonts\georgia.ttf", 64)
    italic_font = font(r"C:\Windows\Fonts\georgiai.ttf", 64)
    body_font = font(r"C:\Windows\Fonts\segoeui.ttf", 20)
    small_font = font(r"C:\Windows\Fonts\segoeui.ttf", 13)

    draw.text((72, 146), "MAISON LUMIÈRE", font=eyebrow_font, fill=gold)
    draw.line([(72, 178), (152, 178)], fill=gold, width=1)

    title_y = 205
    draw.text((70, title_y), "Seasonal French cooking,", font=title_font, fill=ivory)
    draw.text((70, title_y + 82), "quietly luminous.", font=italic_font, fill=ivory)

    draw.text(
        (72, 430),
        "Sample menu  ·  Editorial photography  ·  WhatsApp enquiries",
        font=body_font,
        fill=muted,
    )
    draw.text(
        (72, 548),
        "PORTFOLIO DEMO — NOT A REAL RESTAURANT",
        font=small_font,
        fill=gold,
    )

    canvas.convert("RGB").save(
        os.path.join(ROOT, "public", "og-image.webp"),
        "WEBP",
        quality=88,
        method=6,
    )
    print("og-image: 1200x630")


if __name__ == "__main__":
    build_assets()
    build_og_image()
