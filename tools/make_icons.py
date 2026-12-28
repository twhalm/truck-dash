"""Draws the app icons: python3 tools/make_icons.py <folder>"""
import math
import sys

from PIL import Image, ImageDraw

SIZE = 2048
INK = "#f2f1ec"
WIDTH = int(SIZE * 0.045)

image = Image.new("RGB", (SIZE, SIZE), "black")
draw = ImageDraw.Draw(image)
draw.arc([SIZE * 0.24, SIZE * 0.27, SIZE * 0.76, SIZE * 0.79], 180, 360, fill=INK, width=WIDTH)

x, y = SIZE * 0.5, SIZE * 0.53
angle = math.radians(-52)
draw.line([x, y, x + SIZE * 0.17 * math.cos(angle), y + SIZE * 0.17 * math.sin(angle)], fill=INK, width=WIDTH)
r = SIZE * 0.045
draw.ellipse([x - r, y - r, x + r, y + r], fill=INK)

for n in (192, 512):
    image.resize((n, n), Image.LANCZOS).save(f"{sys.argv[1]}/icon-{n}.png")
