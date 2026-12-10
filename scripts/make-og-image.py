"""Rebuild the link-share preview image (public/Images/og-image.jpg).

Run after replacing your photo in src/assets/sandeep.webp:

    npm run og-image

It also copies the photo to public/Images/sandeep.webp, which Google's
structured data in public/index.html points to.

Needs Python 3 with Pillow (pip3 install Pillow).
"""

import shutil
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit("Pillow is not installed. Run: pip3 install Pillow")

# Edit these to change the text on the image.
NAME_LINES = ["Sandeep", "Yadav"]
TITLE_LINES = ["Full Stack & Mobile", "App Developer"]
SKILLS = "React · React Native · Node.js"

ROOT = Path(__file__).resolve().parent.parent
PHOTO = ROOT / "src/assets/sandeep.webp"
PHOTO_COPY = ROOT / "public/Images/sandeep.webp"
OUTPUT = ROOT / "public/Images/og-image.jpg"

WIDTH, HEIGHT = 1200, 630
BACKGROUND = (33, 33, 33)   # --black in src/styles/global.ts
GREEN = (35, 206, 107)      # --green in src/styles/global.ts
WHITE = (255, 255, 255)
GREY = (190, 190, 190)

PHOTO_SIZE = 470
PHOTO_X = PHOTO_Y = 80
RING = 6
TEXT_X = 610

FONT_CANDIDATES = [  # (path, index of the font inside the file: bold, regular)
    ("/System/Library/Fonts/HelveticaNeue.ttc", 1, 0),
    ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 0, 0),
    ("C:/Windows/Fonts/arialbd.ttf", 0, 0),
]


def load_fonts():
    for path, bold_index, regular_index in FONT_CANDIDATES:
        if Path(path).exists():
            def font(size, bold=False):
                return ImageFont.truetype(path, size, index=bold_index if bold else regular_index)
            return font(78, bold=True), font(38), font(30)
    sys.exit("No usable font found. Add one to FONT_CANDIDATES in this script.")


def main():
    if not PHOTO.exists():
        sys.exit(f"Photo not found: {PHOTO}")

    shutil.copyfile(PHOTO, PHOTO_COPY)

    name_font, title_font, skills_font = load_fonts()
    image = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    draw = ImageDraw.Draw(image)

    # Square-crop the photo so any shape works: centred side to side, and
    # near the top of a tall photo so the head is not cut off.
    photo = Image.open(PHOTO).convert("RGB")
    side = min(photo.size)
    left, top = (photo.width - side) // 2, (photo.height - side) // 5
    photo = photo.crop((left, top, left + side, top + side)).resize((PHOTO_SIZE, PHOTO_SIZE), Image.LANCZOS)

    mask = Image.new("L", (PHOTO_SIZE, PHOTO_SIZE), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, PHOTO_SIZE - 1, PHOTO_SIZE - 1), fill=255)
    draw.ellipse((PHOTO_X - RING, PHOTO_Y - RING, PHOTO_X + PHOTO_SIZE + RING - 1, PHOTO_Y + PHOTO_SIZE + RING - 1), fill=GREEN)
    image.paste(photo, (PHOTO_X, PHOTO_Y), mask)

    y = 190
    for line in NAME_LINES:
        draw.text((TEXT_X, y), line, font=name_font, fill=WHITE)
        y += 90
    y += 20
    for line in TITLE_LINES:
        draw.text((TEXT_X, y), line, font=title_font, fill=GREEN)
        y += 48
    draw.text((TEXT_X, y + 24), SKILLS, font=skills_font, fill=GREY)

    image.save(OUTPUT, quality=88, optimize=True)
    print(f"Saved {OUTPUT.relative_to(ROOT)} and updated {PHOTO_COPY.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
