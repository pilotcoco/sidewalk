"""Create original geometric SVG studies and PNG mapping fixtures; no external art.

Run manually when intentionally regenerating Phase 01 fixtures. Runtime and build
do not depend on Python. This overwrites fixture files; replace with real assets
through catalog data instead of running it after an asset handoff.
"""
from pathlib import Path
import json
import struct
import zlib

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'public/assets'

# Retire the Phase 01 reset utility once photographic art has been curated.
# Otherwise it would erase the approved composition and its source manifest.
if (ASSETS / 'hero/sources.json').exists():
    raise SystemExit('Phase 02 Hero assets are present. Edit the catalogs directly; do not reset Phase 01 fixtures.')


def write(path, content):
    target = ROOT / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content + '\n', encoding='utf-8')


def svg(path, body, width=600, height=750, label='Original demo placeholder'):
    write(path, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" width="{width}" height="{height}"><title>{label}</title>{body}</svg>')


def asset(path, alt, width=600, height=750):
    return dict(src='/assets/' + path, alt=alt, width=width, height=height)


# Fictional names, people, copy and addresses; IDs stay independent of display names.
BRANDS = [
    ('store-01', 'form-and-fold', 'Form & Fold', 'Lin Wei', 'Avant-garde', '#E7E7E7', '#171717', '#A4A5A8', 'Ink', 'Silver', "Jing’an", 'architectural-grid', 'group-reveal', 'I start with a folded sheet of paper, then ask what happens when it moves. These are clothes for taking up a little space.'),
    ('store-02', 'petal-frequency', 'Petal Frequency', 'Mei Luo', 'Playful Patterns', '#EBACCC', '#284CB3', '#D83E35', 'Blue', 'Red', 'Xuhui', 'pattern-stagger', 'pattern-parallax', 'My sketchbook is full of flowers that don’t exist. I draw them big enough to wear, for days that could use a little color.'),
    ('store-03', 'between-reeds', 'Between Reeds', 'Yun Shen', 'Contemporary Oriental', '#DED8C7', '#454A3E', '#923D31', 'Ink green', 'Vermilion', 'Huangpu', 'scrolling-scroll', 'horizontal-unfold', 'I keep returning to the space between a sleeve and an arm. A quiet line, a soft fold, something that leaves room to move.'),
    ('store-04', 'still-room', 'Still Room', 'An Xu', 'Quiet Gallery', '#EAE5D9', '#514E44', '#B0AA98', 'Stone', 'Sand', 'Changning', 'gallery-editorial', 'sticky-editorial', 'I collect fabrics before I draw shapes. A little weight, a dry touch, a softened edge: the small things become the whole piece.'),
    ('store-05', 'cut-and-matter', 'Cut & Matter', 'Jia Tang', 'Experimental Collage', '#3449C5', '#F1EEE7', '#D4E752', 'Cobalt', 'Acid green', 'Yangpu', 'experimental-collage', 'collage-assembly', 'I pin scraps to the studio wall until they start a conversation. Nothing quite matches, and that’s usually where I begin.'),
    ('store-06', 'a-small-hem', 'A Small Hem', 'Ning Zhou', 'Romantic Atelier', '#E7CED0', '#4C5547', '#A9B5A0', 'Dusty pink', 'Sage', 'Hongkou', 'atelier-notebook', 'lookbook-reveal', 'I sew little reminders into everyday clothes: a gathered cuff, a ribbon inside a seam. The details are mostly for you.'),
]

SHAPES = {
    'top': 'M220 170 L270 150 Q300 185 330 150 L380 170 L440 250 L385 290 L360 260 L360 495 L240 495 L240 260 L215 290 L160 250 Z',
    'bottom': 'M225 195 L375 195 L400 555 L325 555 L300 330 L275 555 L200 555 Z',
    'dress': 'M260 150 Q300 180 340 150 L365 230 L345 310 L420 565 L180 565 L255 310 L235 230 Z',
    'outerwear': 'M235 160 L280 140 L300 175 L320 140 L365 160 L440 300 L390 335 L365 280 L375 550 L225 550 L235 280 L210 335 L160 300 Z',
    'hat': 'M215 355 L240 235 Q300 190 360 235 L385 355 L440 385 Q300 435 160 385 Z',
    'shoes': 'M200 300 L270 300 L280 395 L325 420 L325 455 L180 455 L180 400 Z M340 300 L410 300 L420 395 L465 420 L465 455 L320 455 L320 400 Z',
}
ITEMS = [('Folded cotton shirt', 'top', 95), ('Wide-leg trousers', 'bottom', 145), ('Open-seam jacket', 'outerwear', 210), ('Gathered day dress', 'dress', 175), ('Soft-brim hat', 'hat', 65), ('Everyday leather flats', 'shoes', 135), ('Fine-knit tank', 'top', 80), ('Panel skirt', 'bottom', 120)]


def png(path, rects):
    width, height = 32, 64
    pixels = [bytearray(width * 4) for _ in range(height)]
    for x, y, w, h, color in rects:
        rgb = bytes.fromhex(color.lstrip('#')) + b'\xff'
        for yy in range(y, min(y + h, height)):
            for xx in range(x, min(x + w, width)):
                pixels[yy][xx * 4:xx * 4 + 4] = rgb
    def chunk(name, data):
        return struct.pack('>I', len(data)) + name + data + struct.pack('>I', zlib.crc32(name + data))
    raw = b''.join(b'\x00' + row for row in pixels)
    data = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw)) + chunk(b'IEND', b'')
    target = ASSETS / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)


SLOT_RECTS = {
    'top': [(10, 18, 12, 18), (7, 19, 3, 8), (22, 19, 3, 8)],
    'bottom': [(10, 35, 12, 7), (10, 42, 5, 13), (17, 42, 5, 13)],
    'dress': [(11, 18, 10, 16), (9, 34, 14, 15), (7, 49, 18, 3)],
    'outerwear': [(8, 17, 6, 25), (18, 17, 6, 25), (5, 19, 3, 19), (24, 19, 3, 19)],
    'hat': [(10, 5, 12, 5), (7, 10, 18, 2)],
    'shoes': [(9, 56, 6, 4), (17, 56, 7, 4)],
}
FOLDERS = {'top': 'tops', 'bottom': 'bottoms', 'dress': 'dresses', 'outerwear': 'outerwear', 'hat': 'hats', 'shoes': 'shoes'}
png('avatars/base/body.png', [(12, 7, 8, 9, '#BF8E72'), (14, 16, 4, 3, '#BF8E72'), (10, 19, 12, 17, '#BF8E72'), (7, 24, 3, 16, '#BF8E72'), (22, 24, 3, 16, '#BF8E72'), (10, 36, 5, 21, '#BF8E72'), (17, 36, 5, 21, '#BF8E72')])
png('avatars/hair/default.png', [(11, 6, 10, 4, '#302B29'), (11, 10, 2, 6, '#302B29')])
for slot, color in [('top', '#FFFFFF'), ('bottom', '#525B64'), ('shoes', '#272727')]:
    png(f'avatars/{FOLDERS[slot]}/default.png', [(*rect, color) for rect in SLOT_RECTS[slot]][:])
# Default bottoms are shorts; mapping fixtures above are long trousers.
png('avatars/bottoms/default.png', [(10, 35, 12, 7, '#525B64'), (10, 42, 5, 3, '#525B64'), (17, 42, 5, 3, '#525B64')])

stores, products, heroes, manifest = [], [], [], []
for idx, brand in enumerate(BRANDS):
    sid, slug, name, designer, direction, bg, fg, accent, color1, color2, district, layout, animation, intro = brand
    # Use a midtone for the white-on-blue store's product silhouette.
    primary = '#3449C5' if idx == 4 else ('#8B686D' if idx == 5 else fg)
    colors = [(color1, primary), (color2, accent)]
    base = f'public/assets/stores/{sid}'
    for subdir in ['textures', 'lookbook', 'physical-store', 'products']:
        (ROOT / base / subdir).mkdir(parents=True, exist_ok=True)
    svg(f'{base}/physical-store/studio.svg', f'<rect width="900" height="600" fill="{bg}"/><path d="M110 510V140H790V510 M450 140V510 M140 190H420V480H140Z M480 190H760V480H480Z" fill="none" stroke="{primary}" stroke-width="3"/><path d="M90 510H810 M200 140V100H700V140" fill="none" stroke="{primary}" stroke-width="3"/><text x="450" y="555" text-anchor="middle" fill="{primary}" font-size="16" font-family="sans-serif">FICTIONAL STUDIO · PLACEHOLDER</text>', 900, 600)
    svg(f'{base}/storefront.svg', f'<rect width="900" height="600" fill="{bg}"/><path d="M160 450L340 150L480 450Z M470 450L620 220L760 450Z" fill="none" stroke="{primary}" stroke-width="3"/><circle cx="660" cy="140" r="45" fill="{accent}"/>', 900, 600)
    svg(f'{base}/lookbook/study-01.svg', f'<rect width="600" height="750" fill="{bg}"/><path d="{SHAPES["dress"]}" fill="{primary}"/><path d="M300 180V550" stroke="{accent}" stroke-width="4"/>')
    if idx == 1:
        svg(f'{base}/textures/pattern.svg', '<rect width="160" height="160" fill="#EBACCC"/><g fill="#D83E35"><ellipse cx="80" cy="48" rx="16" ry="30"/><ellipse cx="80" cy="112" rx="16" ry="30"/><ellipse cx="48" cy="80" rx="30" ry="16"/><ellipse cx="112" cy="80" rx="30" ry="16"/></g><circle cx="80" cy="80" r="14" fill="#284CB3"/>', 160, 160)
    pids = []
    for number, (item_name, category, price) in enumerate(ITEMS, 1):
        pid = f'{sid}-product-{number:03d}'
        pids.append(pid)
        folder = f'stores/{sid}/products/product-{number:03d}'
        svg(f'public/assets/{folder}/main.svg', f'<rect width="600" height="750" fill="#F4F3EF"/><path d="{SHAPES[category]}" fill="{primary}"/><path d="M285 220V460 M315 220V460" stroke="{accent}" stroke-width="2" opacity=".6"/><text x="30" y="715" fill="#595955" font-size="13" font-family="sans-serif">DEMO GARMENT STUDY · {number:03d}</text>')
        svg(f'public/assets/{folder}/detail.svg', f'<rect width="600" height="750" fill="{bg}"/><g transform="translate(-160,-170) scale(1.65)"><path d="{SHAPES[category]}" fill="{primary}"/><path d="M285 220V460 M315 220V460" stroke="{accent}" stroke-width="2"/></g>')
        sizes = ['One size'] if category == 'hat' else (['36', '37', '38'] if category == 'shoes' else ['S', 'M', 'L'])
        variants = []
        for ci, (color, hex_color) in enumerate(colors):
            sprite = f'avatars/{FOLDERS[category]}/{sid}-{ci + 1:02d}.png'
            png(sprite, [(*rect, hex_color) for rect in SLOT_RECTS[category]])
            for size in sizes:
                variants.append(dict(skuId=f'{pid}-{ci + 1:02d}-{size.lower().replace(" ", "-")}', color=color, colorHex=hex_color, size=size, available=not (ci == 1 and size == sizes[-1]), avatarSprite='/assets/' + sprite))
        products.append(dict(id=pid, storeId=sid, name=item_name, description=f'A {direction.lower()} study from {name}. Fictional sample product for the Sidewalk prototype.', category=category, price=price + idx * 5, currency='USD', images=[asset(f'{folder}/main.svg', f'{name} {item_name}, original placeholder illustration'), asset(f'{folder}/detail.svg', f'{item_name}, placeholder detail study')], material='100% cotton (demo specification)' if category != 'shoes' else 'Leather upper, rubber sole (demo specification)', careInstructions='Follow the care label. Placeholder specifications; replace before release.', sizeGuide=[dict(size=s, measurements='Demo sizing — real measurements to be supplied.') for s in sizes], variants=variants, avatarSlot='headwear' if category == 'hat' else category, isDemo=True))
    stores.append(dict(id=sid, slug=slug, name=name, designerName=designer, shortDescription=intro, fullDescription=intro + ' This label and designer are fictional, created for this demo.', artDirection=direction, theme=dict(accent=accent, muted=bg, fontFamily='Georgia, serif'), layoutType=layout, animationType=animation, heroImage=asset(f'stores/{sid}/storefront.svg', f'{name}, placeholder visual study', 900, 600), lookbookImages=[asset(f'stores/{sid}/lookbook/study-01.svg', f'{name}, placeholder lookbook')], backgroundColor=bg, backgroundPattern=f'/assets/stores/{sid}/textures/pattern.svg' if idx == 1 else None, foregroundColor=fg, physicalStoreImage=asset(f'stores/{sid}/physical-store/studio.svg', f'Fictional {name} studio illustration', 900, 600), physicalStoreAddress=f'Placeholder address: Studio {idx + 1:02d}, Demo Lane (fictional)', district=f'{district}, Shanghai', featuredProductIds=pids[:6], productIds=pids, isDemo=True))

for n in range(1, 18):
    store = stores[(n - 1) % 6]
    active = n <= 6
    path = f'hero/hero-{n:02d}.svg'
    # Each is an independently authored local study, including 11 atmosphere-only entries.
    svg('public/assets/' + path, f'<rect width="600" height="750" fill="{store["backgroundColor"]}"/><g transform="rotate({(n % 5 - 2) * 8} 300 375)"><rect x="{80 + n * 3}" y="130" width="{250 + n * 6}" height="460" fill="{store["theme"]["accent"]}"/><circle cx="300" cy="345" r="{65 + n * 4}" fill="{store["foregroundColor"]}"/></g><text x="30" y="715" font-family="sans-serif" font-size="14" fill="{store["foregroundColor"]}">HERO STUDY {n:02d} · PLACEHOLDER</text>')
    heroes.append(dict(id=f'hero-{n:02d}', **asset(path, f'Original abstract fashion composition {n:02d}'), storeId=store['id'] if active else None, role='store' if active else 'lookbook', composition=dict(x=8 + (n * 19) % 83, y=7 + (n * 23) % 78, rotation=(n % 5 - 2) * 8, scale=0.7 + (n % 4) * 0.12)))

svg('public/assets/favicon.svg', '<rect width="64" height="64" fill="#171717"/><text x="32" y="48" font-family="Georgia,serif" text-anchor="middle" font-size="52" fill="#F6F5F1">s</text>', 64, 64)
write('src/data/stores/stores.json', json.dumps(stores, ensure_ascii=False, indent=2))
write('src/data/products/products.json', json.dumps(products, ensure_ascii=False, indent=2))
write('src/data/hero.json', json.dumps(heroes, ensure_ascii=False, indent=2))
for path in sorted(ASSETS.rglob('*')):
    if path.is_file() and path.name != 'manifest.json':
        manifest.append(dict(path='/assets/' + str(path.relative_to(ASSETS)), source='Original code-drawn Phase 01 placeholder', generator='scripts/create-placeholder-assets.py', usage='Replaceable demo fixture; not real brand photography or final avatar art'))
write('public/assets/manifest.json', json.dumps(manifest, ensure_ascii=False, indent=2))
print(f'Created {len(stores)} stores, {len(products)} products, {len(heroes)} Hero entries and {len(manifest)} asset records.')
