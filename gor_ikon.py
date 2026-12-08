#!/usr/bin/env python3
"""Ikoner för Kemikollen: en kolv med en förstoringsglaskontur, på djup petroleumsblå botten."""
import os
from PIL import Image, ImageDraw

ACC = (36, 84, 96)      # djup petrol
PAPER = (251, 243, 234)
GULD = (242, 201, 76)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.72 if maskable else 0.90
    cx = S / 2
    # kolv: hals + konisk kropp
    neck_w = S * 0.15 * k
    neck_top = S * 0.26
    body_top = S * 0.47
    body_w = S * 0.46 * k
    body_bot = S * 0.74
    d.rounded_rectangle([cx - neck_w / 2, neck_top, cx + neck_w / 2, body_top + S * 0.02],
                        radius=neck_w * 0.25, fill=PAPER)
    d.polygon([(cx - neck_w / 2, body_top),
               (cx + neck_w / 2, body_top),
               (cx + body_w / 2, body_bot),
               (cx - body_w / 2, body_bot)], fill=PAPER)
    d.ellipse([cx - body_w / 2, body_bot - S * 0.06, cx + body_w / 2, body_bot + S * 0.06], fill=PAPER)
    # vätska i kolven
    d.polygon([(cx - body_w * 0.40, body_bot - S * 0.10),
               (cx + body_w * 0.40, body_bot - S * 0.10),
               (cx + body_w * 0.47, body_bot),
               (cx - body_w * 0.47, body_bot)], fill=ACC)
    # förstoringsglas i guld över kolvens hals
    r = S * 0.19 * k
    gx = cx + S * 0.20
    gy = S * 0.33
    d.ellipse([gx - r, gy - r, gx + r, gy + r], outline=GULD, width=int(S * 0.045))
    d.line([(gx + r * 0.72, gy + r * 0.72), (gx + r * 1.55, gy + r * 1.55)],
           fill=GULD, width=int(S * 0.055))
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
