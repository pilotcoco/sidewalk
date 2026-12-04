"""Normalize the checked-in capture into the application catalog, without network access.

The capture remains untouched. Missing merchant specifications stay missing;
one explicitly non-purchasable preview variant supports the pixel companion.
"""
import argparse
import copy
import json
import math
import re
import shutil
import hashlib
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CAPTURE = ROOT / 'data/brand-capture'


class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
    def handle_data(self, data):
        self.parts.append(data)
    def handle_starttag(self, tag, attrs):
        if tag in ('p', 'li', 'br', 'h5', 'tr', 'td'): self.parts.append('\n')
    def handle_endtag(self, tag):
        if tag in ('p', 'li', 'h5', 'tr', 'td'): self.parts.append('\n')


def plain(html):
    parser = Text()
    parser.feed(html or '')
    return '\n'.join(filter(None, (re.sub(r'\s+', ' ', line).strip() for line in ''.join(parser.parts).splitlines())))


COLORS = {
    'black': '#242424', 'navy': '#283448', 'blue': '#6c88a1', 'indigo': '#354762',
    'white': '#eeece6', 'ivory': '#e7e0cc', 'cream': '#e9dfc9', 'grey': '#989894',
    'gray': '#989894', 'silver': '#b1b3b5', 'camel': '#ab8a62', 'khaki': '#a59673',
    'brown': '#776050', 'espresso': '#493a33', 'beige': '#c4b397', 'champagne': '#d4c4a6',
    'pink': '#d0a0af', 'lavender': '#b8a6c8', 'green': '#737c62', 'red': '#ac413c',
    'yellow': '#d6bc63', 'amber': '#b87c42', '蓝色': '#6c88a1',
}


def color_hex(label):
    label = label.lower()
    for name, value in COLORS.items():
        if (name in label if name == '蓝色' else re.search(r'\b' + re.escape(name) + r'\b', label)): return value
    return '#a8a49c'


def category(record):
    title = record['title'].lower()
    if re.search(r'\b(necklaces?|rings?|belt|neck warmer|arm warmers?|backpack)\b|neck wrap$', title): return 'accessory'
    if any(word in title for word in ['beanie', 'hat']): return 'hat'
    if any(word in title for word in ['sneaker', 'shoe', 'loafer']): return 'shoes'
    if any(word in title for word in ['jacket', 'coat', 'trench']): return 'outerwear'
    if 'bikini set' in title or 'co-ord' in title or 'summer set' in title: return 'dress'
    if any(word in title for word in ['skirt', 'skort', 'pants', 'trouser', 'jeans', 'shorts', 'bloomers', 'joggers', '裤', '半身裙']): return 'bottom'
    return 'top'


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--keep-sixth', action='store_true', help='Retain the sixth demo storefront until its source is supplied.')
    parser.add_argument('--refresh-hero', action='store_true', help='Explicitly rebuild the Hero collage; normal imports preserve the accepted collage.')
    args = parser.parse_args()
    brands = json.loads((CAPTURE / 'brands.json').read_text())
    records = json.loads((CAPTURE / 'products.json').read_text())
    manifest = {asset['localPath']: asset for asset in json.loads((CAPTURE / 'assets.json').read_text())}
    selected_cdou = ROOT / 'data/cdou-capture'
    cdou_records = json.loads((selected_cdou / 'products.json').read_text())
    cdou_brand = json.loads((selected_cdou / 'brand.json').read_text())
    cdou_manifest = {asset['localPath']: asset for asset in json.loads((selected_cdou / 'assets.json').read_text())}
    # Copy the already-cropped supplied files, without modifying either capture.
    for path, meta in cdou_manifest.items():
        source = selected_cdou / path
        assert hashlib.sha256(source.read_bytes()).hexdigest() == meta['sha256'], path
        target = ROOT / 'public/assets/brands/cdou-selected' / path.removeprefix('assets/')
        target.parent.mkdir(parents=True, exist_ok=True)
        if not target.exists() or target.read_bytes() != source.read_bytes(): shutil.copyfile(source, target)
    old_stores = json.loads((ROOT / 'src/data/stores/stores.json').read_text())
    old_products = json.loads((ROOT / 'src/data/products/products.json').read_text())
    # Keep a catalog snapshot for repeatable reimports, including the optional
    # sixth storefront. This is an archive, never a runtime source of real facts.
    archive = ROOT / 'data/demo-catalog-before-capture.json'
    if not archive.exists(): archive.write_text(json.dumps({'stores': old_stores, 'products': old_products}, ensure_ascii=False, indent=2) + '\n')
    original = json.loads(archive.read_text())
    old_stores, old_products = original['stores'], original['products']
    palette = {}
    for product in old_products:
        for variant in product['variants']:
            palette.setdefault(product['category'], {})[variant['colorHex']] = variant['avatarSprite']

    def sprite(slot, hex_value):
        choices = palette['hat' if slot == 'headwear' else slot or 'top']
        def rgb(value): return tuple(int(value[i:i+2], 16) for i in (1, 3, 5))
        target = rgb(hex_value)
        nearest = min(choices, key=lambda color: math.dist(rgb(color), target))
        return choices[nearest]

    def asset(image, alt):
        selected = image['localPath'].startswith('assets/')
        meta = (cdou_manifest if selected else manifest)[image['localPath']]
        path = '/assets/brands/cdou-selected/' + image['localPath'].removeprefix('assets/') if selected else image['localPath']
        assert (ROOT / 'public' / path.lstrip('/')).is_file(), path
        return {'src': path, 'alt': alt, 'width': meta.get('width') or image.get('sourceWidth') or 900, 'height': meta.get('height') or image.get('sourceHeight') or 1200}

    # Retain the accepted compositions, pairing brands to suitable existing spaces.
    settings = [
        ('roaringwild', 0, ['Individual.', 'Space.', 'Expression.'], 'Contemporary urban design', 'Established in 2010', '#E7E7E7', '#171717'),
        ('rarely-alike', 1, ['Comfort.', 'Self-expression.'], 'Comfort, aesthetics & playfulness', 'London · Established in 2021', '#E7CED0', '#4b3840'),
        ('cdou', 2, ['City dressing.', 'Outward journey.'], 'Denim & everyday movement', 'CDOU select · Shanghai', '#DED8C7', '#454A3E'),
        ('square-circle', 3, ['Timeless.', 'Contemporary.'], 'Geometry, texture & restraint', 'Chongqing · Established in 2016', '#EAE5D9', '#514E44'),
        ('medium-well', 4, ['Medium', 'Well'], 'Perfection in imperfection', 'Independent design', '#e8e4da', '#40453d'),
    ]
    short_copy = {
        'roaringwild': 'Established in 2010, ROARINGWILD explores the relationship between the individual and space through precise cutting, considered textures, and functional design.',
        'rarely-alike': 'Born in London in 2021, Rarely Alike balances comfort, aesthetics, and playfulness. Its name celebrates individual differences and personal expression.',
        'square-circle': 'Established in Chongqing in 2016, SQUARE CIRCLE balances the timeless and the contemporary through geometric lines, soft textures, and considered details.',
        'medium-well': 'Expressing perfection through imperfection.',
        'cdou': 'City Dressing Outward Journey.',
    }
    presentation = json.loads((ROOT / 'src/data/storefrontPresentation.json').read_text())
    products, stores = [], []
    for brand_id, index, headline, direction, location, background, foreground in settings:
        brand = next(brand for brand in brands if brand['id'] == brand_id)
        if brand_id == 'cdou': brand = {**brand, **cdou_brand}
        store = copy.deepcopy(old_stores[index])
        selected = cdou_records if brand_id == 'cdou' else [record for record in records if record['brandId'] == brand_id]
        for record in selected:
            kind = category(record)
            slot = 'headwear' if kind == 'hat' else None if kind == 'accessory' else kind
            variants = []
            options = record.get('options') or []
            color_position = next((option.get('position', i + 1) for i, option in enumerate(options) if option['name'].lower() in ('color', 'colour', '颜色分类', 'item')), None)
            size_position = next((option.get('position', i + 1) for i, option in enumerate(options) if 'size' in option['name'].lower() or option['name'] == '尺码'), None)
            for i, raw in enumerate(record.get('sku') or []):
                if 'options' in raw:
                    color, size = raw['options']['颜色分类'], raw['options']['尺码']
                else:
                    color = raw.get(f'option{color_position}') if color_position else 'As pictured'
                    size = raw.get(f'option{size_position}') if size_position else 'One size'
                hex_value = color_hex(color)
                variants.append({'skuId': f"{record['id']}-variant-{raw.get('id') or i + 1}", 'color': color, 'colorHex': hex_value, 'size': size, 'available': raw.get('available', raw.get('selectable', False)), 'avatarSprite': sprite(slot, hex_value), 'price': float(raw.get('price', record['price'])), 'sourceVariantId': str(raw['id']) if raw.get('id') else None, 'sourceSku': raw.get('sku')})
            if not variants:
                variants = [{'skuId': record['id'] + '-preview', 'color': 'As pictured', 'colorHex': color_hex(record['title']), 'size': 'Preview only', 'available': True, 'avatarSprite': sprite(slot, color_hex(record['title'])), 'isPreview': True}]
            source_text = plain(record.get('descriptionHtml')) or record.get('sourceDescription', '')
            description = source_text.split('DETAILS')[0].removeprefix('DESCRIPTION').strip()
            # Do not put an unlabeled size table into the body description.
            description = re.split(r'SIZE\s*CHA\s*RT|SIZEGUIDE|SIZE GUIDE', description, flags=re.I)[0].strip()
            if not description: description = f"{record['title']} from {brand['name']}. See the brand source for full details."
            images = [asset(image, f"{brand['name']} — {record['title']}, image {i+1}") for i, image in enumerate(record['images'])]
            materials = re.findall(r'[^\n]*(?:\d+\s*%)[^\n]*', source_text)
            care = [line for line in source_text.splitlines() if re.search(r'hand wash|do not bleach|dry clean|tumble dry|iron|hang to dry', line, re.I)]
            products.append({'id': record['id'], 'storeId': store['id'], 'name': record['title'], 'description': description, 'category': kind, 'price': record['price'], 'priceMax': record.get('priceMax', record['price']), 'currency': record['currency'], 'images': images, 'material': '\n'.join(materials) or 'Material composition was not included in the captured specifications.', 'careInstructions': '\n'.join(care) or 'Refer to the brand’s care label and product page.', 'sizeGuide': [], 'variants': variants, 'avatarSlot': slot, 'isDemo': record['isGenerated'], 'purchaseMode': 'captured' if record.get('sku') else 'preview', 'optionLabel': 'Length' if brand_id == 'cdou' and record.get('sku') else 'Item' if any(option['name'].lower() == 'item' for option in options) else 'Color', 'source': {'id': record['sourceId'], 'url': record.get('productUrl') or record['sourceUrl'], 'title': record.get('sourceTitle', record['title']), 'titleOrigin': record['titleOrigin'], 'priceOrigin': record['priceOrigin'], 'recordType': record['recordType'], 'description': source_text}})
        brand_products = [product for product in products if product['storeId'] == store['id']]
        # The supplied CDOU order is authoritative: A4 first, A7 tenth.
        hero_product = brand_products[2] if brand_id == 'roaringwild' else next((product for product in brand_products if product['category'] not in ('accessory', 'shoes', 'hat')), brand_products[0])
        hero = hero_product['images'][0]
        second = next(product for product in brand_products if product['id'] != hero_product['id'])['images'][0]
        store.update({'slug': brand_id, 'name': brand['name'], 'designerName': brand['name'], 'shortDescription': short_copy[brand_id], 'fullDescription': brand['description'] if brand_id not in ('cdou', 'medium-well') else short_copy[brand_id], 'artDirection': direction, 'heroImage': hero, 'lookbookImages': [hero, second], 'backgroundColor': background, 'foregroundColor': foreground, 'backgroundPattern': None, 'physicalStoreImage': second, 'physicalStoreAddress': 'Discover the brand through its official collection and profile.', 'district': location, 'featuredProductIds': [product['id'] for product in brand_products[:12]], 'productIds': [product['id'] for product in brand_products], 'isDemo': False, 'source': {'brandId': brand_id, 'url': brand['sourceUrl'], 'descriptionUrl': brand.get('descriptionSourceUrl', brand['sourceUrl']), 'logo': asset(brand['avatar'], brand['name'] + ' brand profile image'), 'locationNote': location}, 'editorial': {'headline': headline, 'collectionTitle': 'Selected from the collection', 'imageCaption': f"From {brand['name']}’s collection", 'signoff': short_copy[brand_id], 'notes': []}})
        store['theme']['accent'] = foreground
        store.update(presentation.get(brand_id, {}))
        store['theme']['muted'] = store['backgroundColor']
        stores.append(store)
    if args.keep_sixth:
        stores.append(old_stores[5])
        products.extend(product for product in old_products if product['storeId'] == old_stores[5]['id'])
    order = json.loads((ROOT / 'src/data/storeOrder.json').read_text())
    stores.sort(key=lambda store: order.index(store['slug']) if store['slug'] in order else len(order))
    hero = json.loads((ROOT / 'src/data/hero.json').read_text())
    used_photos = set()
    for i, image in enumerate(hero if args.refresh_hero else []):
        store = stores[i % len(stores)]
        pool = [product for product in products if product['storeId'] == store['id']]
        photo = store['heroImage'] if i < len(stores) else next(product['images'][0] for product in pool if product['images'][0]['src'] not in used_photos)
        used_photos.add(photo['src'])
        image.update(photo)
        image['storeId'] = store['id'] if i < len(stores) else None
        image['composition']['aspectRatio'] = photo['width'] / photo['height']
    for relative, data in [('stores/stores.json', stores), ('products/products.json', products), ('hero.json', hero)]:
        (ROOT / 'src/data' / relative).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({'stores': len(stores), 'products': len(products), 'capturedSkuRecords': sum(len(p['variants']) for p in products if p.get('purchaseMode') == 'captured'), 'previewOnly': sum(p.get('purchaseMode') == 'preview' for p in products)}))


if __name__ == '__main__': main()
