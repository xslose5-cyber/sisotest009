"""홈페이지 사진에 SISO 워터마크를 넣습니다.

사진 한가운데에 SISO 로고와 그 아래 www.mariv.shop 을 옅게(반투명) 넣어, 사진은 그대로 보이면서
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
    """로고 위, 주소 아래로 쌓은 워터마크(RGBA)를 만듭니다. base = 사진의 짧은 변 길이."""
    logo_h = max(48, round(base * 0.16))
    logo = Image.open(LOGO).convert('RGBA')
    logo = logo.crop(logo.getbbox())
    logo = logo.resize((round(logo.width * logo_h / logo.height), logo_h), Image.LANCZOS)
    solid = Image.new('RGBA', logo.size, color + (255,))
    solid.putalpha(logo.getchannel('A'))

    font = load_font(max(14, round(base * 0.042)))
    l, t, r, b = font.getbbox(TEXT)
    tw, th = r - l, b - t
    gap = round(logo_h * 0.12)
    w = max(logo.width, tw)
    h = logo_h + gap + th
    mark = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    mark.alpha_composite(solid, ((w - logo.width) // 2, 0))
    ImageDraw.Draw(mark).text(((w - tw) // 2 - l, logo_h + gap - t), TEXT, font=font, fill=color + (255,))
    return mark


def watermark(path):
    path = Path(path)
    src = Image.open(path)
    palette = src.mode == 'P'
    im = src.convert('RGBA')
    base = min(im.size)

    # 워터마크가 놓일 자리가 밝으면(도면·문서·밝은 장비) 어두운 워터마크, 아니면 흰 워터마크
    size = make_mark(base, (0, 0, 0)).size
    pos = ((im.width - size[0]) // 2, (im.height - size[1]) // 2)
    probe = im.crop((pos[0], pos[1], pos[0] + size[0], pos[1] + size[1])).convert('L')
    bright = ImageStat.Stat(probe).mean[0] > 165
    color, opacity = ((40, 48, 70), 0.24) if bright else ((255, 255, 255), 0.50)

    mark = make_mark(base, color)
    layer = Image.new('RGBA', im.size, (0, 0, 0, 0))
    if not bright:
        # 흰 워터마크가 밝은 부분에서도 보이도록 아주 옅은 그림자
        pad = 12
        sh = Image.new('RGBA', (mark.width + pad * 2, mark.height + pad * 2), (0, 0, 0, 0))
        shadow = Image.new('RGBA', mark.size, (0, 0, 0, 0))
        shadow.putalpha(mark.getchannel('A').point(lambda a: a * 0.40))
        sh.alpha_composite(shadow, (pad, pad))
        sh = sh.filter(ImageFilter.GaussianBlur(max(1, base // 300)))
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
