"""홈페이지 사진에 작은 SISO 워터마크를 넣습니다.

오른쪽 아래 구석에 SISO 로고와 www.mariv.shop 을 반투명하게 넣어, 사진을 보는 데는 거슬리지 않고
사진을 가져가 쓰면 SISO 것임이 드러나게 합니다. 밝은 바탕(도면·문서)에는 어두운 색, 그 밖에는 흰색으로 넣습니다.

사용법 (Pillow 필요: pip install pillow):
    python scripts/watermark.py src/assets/photos/case-17.jpg [다른 파일 ...]

주의: 파일을 그 자리에서 덮어씁니다. 같은 사진에 두 번 돌리면 워터마크가 겹치니, 새 사진에만 한 번 돌리세요.
사진의 촬영 정보(EXIF·GPS)는 저장하면서 함께 지워집니다.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageStat

ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / 'src' / 'assets' / 'logo.png'
TEXT = 'www.mariv.shop'
FONT_CANDIDATES = ['C:/Windows/Fonts/arialbd.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf',
                   '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']


def load_font(size):
    for f in FONT_CANDIDATES:
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def make_mark(base, color):
    """로고 + 주소 한 줄짜리 워터마크(RGBA)를 만듭니다. base = 사진의 짧은 변 길이."""
    logo_h = max(28, round(base * 0.05))
    logo = Image.open(LOGO).convert('RGBA')
    logo = logo.crop(logo.getbbox())
    logo = logo.resize((round(logo.width * logo_h / logo.height), logo_h), Image.LANCZOS)
    alpha = logo.getchannel('A')
    solid = Image.new('RGBA', logo.size, color + (255,))
    solid.putalpha(alpha)

    font = load_font(max(14, round(base * 0.022)))
    tb = font.getbbox(TEXT)
    gap = round(logo_h * 0.3)
    w = logo.width + gap + (tb[2] - tb[0])
    mark = Image.new('RGBA', (w, logo_h), (0, 0, 0, 0))
    mark.alpha_composite(solid, (0, 0))
    d = ImageDraw.Draw(mark)
    d.text((logo.width + gap - tb[0], (logo_h - (tb[3] - tb[1])) // 2 - tb[1]), TEXT, font=font, fill=color + (255,))
    return mark


def watermark(path):
    path = Path(path)
    src = Image.open(path)
    palette = src.mode == 'P'
    im = src.convert('RGBA')
    base = min(im.size)
    margin = round(base * 0.03)

    # 구석이 밝으면(도면·문서) 어두운 워터마크, 아니면 흰 워터마크
    probe = im.crop((im.width // 2, im.height * 3 // 4, im.width, im.height)).convert('L')
    bright = ImageStat.Stat(probe).mean[0] > 170
    color, opacity = ((40, 48, 70), 0.30) if bright else ((255, 255, 255), 0.55)

    mark = make_mark(base, color)
    pos = (im.width - mark.width - margin, im.height - mark.height - margin)
    layer = Image.new('RGBA', im.size, (0, 0, 0, 0))
    if not bright:
        # 흰 워터마크가 밝은 부분에서도 보이도록 옅은 그림자
        shadow = Image.new('RGBA', mark.size, (0, 0, 0, 0))
        shadow.putalpha(mark.getchannel('A').point(lambda a: a * 0.45))
        pad = 8
        sh = Image.new('RGBA', (mark.width + pad * 2, mark.height + pad * 2), (0, 0, 0, 0))
        sh.alpha_composite(shadow, (pad, pad))
        sh = sh.filter(ImageFilter.GaussianBlur(max(1, base // 400)))
        layer.alpha_composite(sh, (pos[0] - pad + 1, pos[1] - pad + 1))
    faded = mark.copy()
    faded.putalpha(mark.getchannel('A').point(lambda a: round(a * opacity)))
    layer.alpha_composite(faded, pos)
    out = Image.alpha_composite(im, layer)

    if path.suffix.lower() in ('.jpg', '.jpeg'):
        out.convert('RGB').save(path, quality=86, optimize=True)
    elif palette:
        out.convert('RGB').quantize(colors=48).save(path, optimize=True)
    else:
        out.save(path, optimize=True)
    return 'dark' if bright else 'white'


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    for p in sys.argv[1:]:
        print(p, watermark(p))
