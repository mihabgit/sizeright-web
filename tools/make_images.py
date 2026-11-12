"""Draws the website's share image and icons, in the same style as the Android app's store graphics.

Run from the sizeright-web folder:  python3 tools/make_images.py
Needs Pillow with libraqm (for Bangla shaping) and the Hind Siliguri / IBM Plex Mono fonts from the
Android project next to this one (../sizeright/app/src/main/res/font).

Writes into src/assets/:
- share.png            1200 x 630, shown when a page link is posted on Facebook, WhatsApp and so on
- apple-touch-icon.png 180 x 180, the icon when a page is added to a phone's home screen
- icon-192.png         192 x 192, the same icon for Android and as a PNG favicon
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/assets"
FONTS = ROOT.parent / "sizeright/app/src/main/res/font"

TEAL = (11, 122, 111)
TEAL_DEEP = (7, 94, 85)
TEAL_TINT = (226, 243, 241)
WHITE = (255, 255, 255)

SS = 4  # supersampling factor for smooth edges


def font(name, size):
    return ImageFont.truetype(str(FONTS / f"{name}.ttf"), size, layout_engine=ImageFont.Layout.RAQM)


def draw_motif(d, s, ox, oy, card=WHITE, person=TEAL, corners=WHITE):
    """The launcher-icon design, in its 108-unit space, scaled by s (same as the app's store graphics)."""
    p = lambda x, y: (ox + x * s, oy + y * s)
    d.rounded_rectangle([p(38, 37), p(70, 71)], radius=4 * s, fill=card)
    d.ellipse([p(47.5, 41.5), p(60.5, 54.5)], fill=person)
    d.chord([p(43.5, 56.5), p(64.5, 77.5)], 180, 360, fill=person)
    w = round(4 * s)
    for pts in ([(32, 42), (32, 32), (42, 32)], [(66, 32), (76, 32), (76, 42)],
                [(76, 66), (76, 76), (66, 76)], [(42, 76), (32, 76), (32, 66)]):
        d.line([p(*q) for q in pts], fill=corners, width=w, joint="curve")
        for q in (pts[0], pts[-1]):
            x, y = p(*q)
            d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=corners)


def icon(size, name):
    big = size * SS
    img = Image.new("RGB", (big, big), TEAL)
    s = big / 72  # the visible 72 units of the 108-unit icon fill the square
    draw_motif(ImageDraw.Draw(img), s, -18 * s, -18 * s)
    img.resize((size, size), Image.LANCZOS).save(OUT / name, optimize=True)


def share_image():
    w, h = 1200 * SS, 630 * SS
    img = Image.new("RGB", (w, h), TEAL)
    glow = Image.new("L", (w, h), 0)
    ImageDraw.Draw(glow).ellipse([760 * SS, 70 * SS, 1250 * SS, 560 * SS], fill=60)
    glow = glow.filter(ImageFilter.GaussianBlur(44 * SS))
    img.paste(Image.new("RGB", (w, h), (40, 150, 138)), mask=glow)
    d = ImageDraw.Draw(img)

    x = 72 * SS
    d.text((x, 70 * SS), "SizeRight", font=font("hind_siliguri_bold", 100 * SS), fill=WHITE)
    d.text((x, 200 * SS), "অনলাইন আবেদনের ছবি ও স্বাক্ষর,", font=font("hind_siliguri_bold", 48 * SS), fill=WHITE)
    d.text((x, 264 * SS), "সঠিক মাপে", font=font("hind_siliguri_bold", 48 * SS), fill=WHITE)
    d.text((x, 340 * SS), "Photo & signature for online forms, at the exact size",
           font=font("hind_siliguri_medium", 28 * SS), fill=TEAL_TINT)

    chip_font = font("hind_siliguri_semibold", 28 * SS)
    cx = x
    for label in ("বিনামূল্যে", "ছবি আপলোড হয় না", "KB-তে ছোট করুন"):
        tw = d.textlength(label, font=chip_font)
        d.rounded_rectangle([cx, 430 * SS, cx + tw + 44 * SS, 484 * SS], radius=27 * SS, fill=TEAL_DEEP)
        d.text((cx + 22 * SS, 457 * SS), label, font=chip_font, fill=WHITE, anchor="lm")
        cx += tw + 60 * SS

    s = 4.6 * SS
    ox, oy = 1000 * SS - 54 * s, 290 * SS - 54 * s
    draw_motif(d, s, ox, oy)
    mono = font("ibm_plex_mono_semibold", 24 * SS)
    d.text((ox + 54 * s, oy + 84 * s), "300 × 300 px · ≤100 KB", font=mono, fill=WHITE, anchor="mt")

    img.resize((1200, 630), Image.LANCZOS).save(OUT / "share.png", optimize=True)


if __name__ == "__main__":
    if not FONTS.is_dir():
        sys.exit(f"Fonts not found in {FONTS}")
    share_image()
    icon(180, "apple-touch-icon.png")
    icon(192, "icon-192.png")
    print("done")
