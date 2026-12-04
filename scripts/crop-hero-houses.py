"""Crop the six supplied houses verbatim; never redraw the user's artwork.

Requires Pillow with WebP support. Output WebP
is lossless, RGBA-verified and keeps one shared vertical canvas for alignment.
"""
from pathlib import Path
import argparse
import hashlib
import json
try:
    from PIL import Image
except ImportError as error:
    raise SystemExit('Requires Pillow with WebP support in the selected Python environment.') from error

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = '4f6a520ba5ba52fb9b1585476725d2b38b0777fdc79f5bf87a8a110f795dd6c3'
FRAMES = [('butcher', 200, 980), ('stationery', 980, 1920),
          ('boutique', 1920, 2760), ('gift', 2760, 3600),
          ('bookstore', 3600, 4480), ('cafe', 4480, 5480)]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('source', type=Path)
    args = parser.parse_args()
    original = args.source.read_bytes()
    assert hashlib.sha256(original).hexdigest() == EXPECTED, 'Unexpected source image'
    image = Image.open(args.source).convert('RGBA')
    assert image.size == (5600, 1384)
    alpha = image.getchannel('A')
    common = alpha.getbbox()
    top, bottom = common[1] - 4, common[3] + 4
    output = ROOT / 'public/assets/hero-houses'
    output.mkdir(parents=True, exist_ok=True)
    assets, provenance = [], []
    visible_pixels = image.width * image.height - alpha.histogram()[0]
    cropped_visible_pixels = 0
    for name, left, right in FRAMES:
        box = alpha.crop((left, 0, right, image.height)).getbbox()
        assert box
        crop_box = (left + box[0] - 4, top, left + box[2] + 4, bottom)
        cropped = image.crop(crop_box)
        path = output / f'{name}.webp'
        cropped.save(path, 'WEBP', lossless=True, quality=100, method=6, exact=True)
        cropped_visible_pixels += cropped.width * cropped.height - cropped.getchannel('A').histogram()[0]
        decoded = Image.open(path).convert('RGBA')
        assert decoded.tobytes() == cropped.tobytes(), f'Pixels changed: {name}'
        asset = {'id': name, 'src': f'/assets/hero-houses/{name}.webp',
                 'alt': '', 'width': cropped.width, 'height': cropped.height,
                 'roofTop': (box[1] - top) / cropped.height * 100}
        assets.append(asset)
        provenance.append({'id': name, 'crop': list(crop_box),
                           'artBounds': [left + box[0], box[1], left + box[2], box[3]],
                           'path': asset['src'], 'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
                           'bytes': path.stat().st_size, 'losslessRgbaVerified': True})
    assert cropped_visible_pixels == visible_pixels, 'Original artwork omitted or duplicated'
    (ROOT / 'src/data/heroHouses.json').write_text(json.dumps(assets, indent=2) + '\n')
    (output / 'provenance.json').write_text(json.dumps({
        'source': str(args.source), 'sourceSha256': EXPECTED,
        'sourceSize': list(image.size), 'nontransparentPixels': visible_pixels, 'allArtPixelsPreserved': True, 'commonVerticalCanvas': [top, bottom],
        'method': 'Crop only; lossless WebP with exact RGBA verification. No redraw or resampling.',
        'houses': provenance,
    }, indent=2) + '\n')
    assert args.source.read_bytes() == original
    print(json.dumps({'houses': len(assets), 'totalBytes': sum(p['bytes'] for p in provenance)}))

if __name__ == '__main__':
    main()
