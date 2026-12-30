"""Generates src/assets/og-image.png and apple-touch-icon.png with Pillow.
Run: python3 scripts/make-images.py (needs DejaVu fonts)."""
from PIL import Image, ImageDraw, ImageFont
import os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src', 'assets')
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
REG = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BLUE = (30, 64, 175)

def logo(draw, x, y, s):
    r = s * 10 / 40
    draw.rounded_rectangle([x, y, x + s, y + s], radius=r, fill=BLUE)
    k = s / 40
    w = max(2, round(3 * k))
    for cx, cy in ((13, 13), (27, 27)):
        draw.ellipse([x + (cx - 4.5) * k, y + (cy - 4.5) * k, x + (cx + 4.5) * k, y + (cy + 4.5) * k], outline='white', width=w)
    draw.line([x + 28 * k, y + 9 * k, x + 12 * k, y + 31 * k], fill='white', width=round(3.2 * k))

# OG image 1200x630
W, H = 1200, 630
img = Image.new('RGB', (W, H), (245, 247, 251))
d = ImageDraw.Draw(img)
for i in range(H):  # soft gradient
    t = i / H
    d.line([(0, i), (W, i)], fill=(int(245 - 20 * t), int(247 - 14 * t), int(251 - 4 * t)))
d.rectangle([0, 0, 18, H], fill=BLUE)
logo(d, 90, 90, 120)
d.text((240, 108), 'Výpočet', font=ImageFont.truetype(BOLD, 72), fill=(17, 24, 39))
d.text((240 + d.textlength('Výpočet ', font=ImageFont.truetype(BOLD, 72)), 108), 'percent', font=ImageFont.truetype(BOLD, 72), fill=BLUE)
d.text((90, 290), 'Kalkulačky a návody na počítanie percent', font=ImageFont.truetype(BOLD, 44), fill=(17, 24, 39))
d.text((90, 370), 'Percentá z čísla · zmena v % · zľavy · DPH 23 %, 19 %, 5 % · úroky', font=ImageFont.truetype(REG, 29), fill=(55, 65, 81))
d.text((90, 520), 'site.vypocetpercentsk.com', font=ImageFont.truetype(BOLD, 36), fill=BLUE)
img.save(os.path.join(OUT, 'og-image.png'), optimize=True)

# Apple touch icon 180x180
icon = Image.new('RGB', (180, 180), BLUE)
di = ImageDraw.Draw(icon)
k = 180 / 40
for cx, cy in ((13, 13), (27, 27)):
    di.ellipse([(cx - 4.5) * k, (cy - 4.5) * k, (cx + 4.5) * k, (cy + 4.5) * k], outline='white', width=13)
di.line([28 * k, 9 * k, 12 * k, 31 * k], fill='white', width=14)
icon.save(os.path.join(OUT, 'apple-touch-icon.png'), optimize=True)
print('ok')
