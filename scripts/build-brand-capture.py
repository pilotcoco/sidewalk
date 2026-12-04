"""Normalize captured public catalogs and download images into local assets.

Input: browser exports under data/brand-capture/raw. No login or cookies needed.
Prices retain source currency. Editorial concept titles/prices are explicitly
generated; missing SKUs stay null. Re-running resumes existing asset downloads.
"""
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode
from urllib.request import Request, urlopen
import argparse
import base64
import hashlib
import html
import json
import mimetypes
import re
import time

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/brand-capture'
RAW = DATA / 'raw'
ASSETS = ROOT / 'public/assets/brands'
SOURCES = [('rarely-alike', 'Rarely Alike', 'https://rarelyalike.com/collections/ss26'),
           ('square-circle', 'SQUARE CIRCLE', 'https://squarecircleoffice.com/collections/new-in'),
           ('roaringwild', 'ROARINGWILD', 'https://roaringwild.com/collections/all-women-products'),
           ('medium-well', 'Medium Well', 'https://www.xiaohongshu.com/user/profile/5f749a10000000000101e029'),
           ('cdou', 'CDOU', 'https://www.xiaohongshu.com/user/profile/664b459a000000000303205f')]


def read(name):
    return json.loads((RAW / (name + '.json')).read_text())


def clean_text(value):
    return html.unescape(re.sub(r'<[^>]+>', ' ', value or '')).strip()


def asset(url, brand, item, index=1):
    url = 'https:' + url if url.startswith('//') else url
    ext = Path(urlsplit(url).path).suffix.lower()
    if 'xhscdn.com' in url and ('webp' in url):
        ext = '.webp'
    if ext not in {'.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif', '.avif'}:
        ext = '.webp' if 'xhscdn.com' in url else '.jpg'
    filename = f'{item}-{index:02d}{ext}' if item != 'avatar' else f'avatar{ext}'
    return dict(sourceUrl=url, localPath=f'/assets/brands/{brand}/{filename}')


def shop_products(brand, source):
    result = []
    host = urlsplit(source).netloc
    for raw in read(brand + '-products')['products']:
        variants = raw.get('variants') or []
        amounts = [Decimal(v['price']) for v in variants]
        result.append(dict(id=f'{brand}-{raw["id"]}', brandId=brand,
                           sourceId=str(raw['id']), title=raw['title'], titleOrigin='source',
                           sourceUrl=f'https://{host}/products/{raw["handle"]}', collectionUrl=source,
                           descriptionHtml=raw.get('body_html'), category=raw.get('product_type'),
                           price=float(min(amounts)) if amounts else None,
                           priceMax=float(max(amounts)) if amounts else None,
                           currency='USD', priceOrigin='source',
                           images=[dict(asset(i['src'], brand, str(raw['id']), n),
                                        sourceWidth=i.get('width'), sourceHeight=i.get('height'),
                                        sourceImageId=str(i['id']))
                                   for n, i in enumerate(raw.get('images', []), 1)],
                           sku=variants or None, options=raw.get('options') or None,
                           isGenerated=False, recordType='source_product'))
    return result


def note_products(brand, source):
    path = RAW / (brand + '-notes.json')
    if not path.exists():
        return []
    overrides_path = DATA / 'editorial-overrides.json'
    overrides = json.loads(overrides_path.read_text()) if overrides_path.exists() else {}
    result = []
    for note in read(brand + '-notes'):
        override = overrides.get(note['id'])
        goods = note.get('goodsDetail')
        if goods:
            retail = float(re.search(r'\d+(?:\.\d+)?', goods['prices'][0]).group())
            member = float(re.search(r'\d+(?:\.\d+)?', goods['prices'][1]).group())
            result.append(dict(id=f'{brand}-{note["id"]}', brandId=brand, sourceId=note['id'],
                               title=goods['title'], titleOrigin='source', sourceTitle=note['noteTitle'],
                               sourceUrl=goods['sourceUrl'], collectionUrl=source,
                               noteUrl=f'https://www.xiaohongshu.com/explore/{note["id"]}',
                               price=retail, currency='CNY', priceOrigin='source', priceKind='displayed_retail',
                               conditionalPrices=[dict(price=member, currency='CNY', condition='Membership price displayed on product detail page')],
                               images=[dict(asset(i['src'], brand, note['id'], n),
                                            sourceWidth=i.get('width'), sourceHeight=i.get('height'))
                                       for n, i in enumerate(goods['images'], 1)],
                               sku=goods['sku'], options=goods['options'], isGenerated=False,
                               recordType='source_product', productUrl=goods['sourceUrl'],
                               productLinkStatus='followed_and_captured', inspectedAt=note['readAt']))
            continue
        # Never silently turn a linked product into an editorial estimate.
        if note.get('commerceLinks') or note.get('commerceControls'):
            raise ValueError(f'Product detail link needs follow-up: {note["id"]}')
        images = note.get('images') or [dict(src=note['image'], width=note.get('width'), height=note.get('height'))]
        result.append(dict(id=f'{brand}-{note["id"]}', brandId=brand, sourceId=note['id'],
                           title=override['title'] if override else note['noteTitle'] + ' · 编辑拟名',
                           titleOrigin='generated', sourceTitle=note['noteTitle'],
                           sourceUrl=f'https://www.xiaohongshu.com/explore/{note["id"]}',
                           collectionUrl=source, sourceDescription=note.get('description'),
                           price=override['price'] if override else None, currency='CNY',
                           priceOrigin='generated',
                           images=[dict(asset(i['src'], brand, note['id'], n),
                                        sourceWidth=i.get('width'), sourceHeight=i.get('height'))
                                   for n, i in enumerate(images, 1)],
                           sku=None, options=override.get('sourceOptions') if override else None, isGenerated=True,
                           recordType='editorial_product_concept', productUrl=None,
                           productLinkStatus='not_exposed_in_web_note',
                           generationReason='No purchasable product link exposed in the inspected web note; title and CNY demo price generated at user request.',
                           inspectedAt=note.get('readAt')))
        if override and override.get('primaryImageIndex') is not None:
            primary = override['primaryImageIndex']
            gallery = result[-1]['images']
            result[-1]['images'] = [gallery[primary]] + [image for index, image in enumerate(gallery) if index != primary]
    return result


def brand_record(brand, name, source):
    if brand in {'medium-well', 'cdou'}:
        raw = read(brand + '-profile')
        return dict(id=brand, name=name, description=raw['description'], descriptionOrigin='source',
                    sourceUrl=source, descriptionSourceUrl=source,
                    avatar=asset(raw['avatar'], brand, 'avatar'), avatarKind='official-profile-avatar')
    raw = read(brand + '-brand')
    description = raw['text']
    if brand == 'rarely-alike':
        description = description.removeprefix('BRAND STORY\n\n')
    elif brand == 'square-circle':
        description = description.removeprefix('About Us\n\n')
    record = dict(id=brand, name=name, description=description, descriptionOrigin='source',
                  sourceUrl=source, descriptionSourceUrl=raw.get('aboutUrl', source))
    if raw.get('avatarScreenshotBase64'):
        folder = ASSETS / brand
        folder.mkdir(parents=True, exist_ok=True)
        (folder / 'avatar.png').write_bytes(base64.b64decode(raw['avatarScreenshotBase64']))
        record.update(avatar=dict(sourceUrl=record['descriptionSourceUrl'], localPath=f'/assets/brands/{brand}/avatar.png'),
                      avatarKind='official-wordmark-screenshot')
    else:
        record.update(avatar=asset(raw['avatar'], brand, 'avatar'), avatarKind='official-site-logo')
    return record


def download(entry):
    path = ROOT / 'public' / entry['localPath'].lstrip('/')
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.stat().st_size:
        content = path.read_bytes()
        return dict(entry, bytes=len(content), sha256=hashlib.sha256(content).hexdigest(), status='downloaded')
    url = entry['sourceUrl']
    for attempt in range(3):
        try:
            headers = {'User-Agent': 'Mozilla/5.0'}
            if 'xhscdn.com' in url:
                headers['Referer'] = 'https://www.xiaohongshu.com/'
            with urlopen(Request(url, headers=headers), timeout=35) as response:
                content = response.read()
                content_type = response.headers.get('Content-Type', '')
            if not content_type.startswith('image/') or len(content) < 80:
                raise ValueError(f'Not an image: {content_type}, {len(content)} bytes')
            path.write_bytes(content)
            return dict(entry, bytes=len(content), contentType=content_type,
                        sha256=hashlib.sha256(content).hexdigest(), status='downloaded')
        except Exception as error:
            if attempt == 2:
                return dict(entry, status='failed', error=str(error))
            time.sleep(1 + attempt)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--download', action='store_true')
    parser.add_argument('--websites-only', action='store_true')
    parser.add_argument('--notes-only', action='store_true')
    parser.add_argument('--workers', type=int, default=4)
    args = parser.parse_args()
    brands, products = [], []
    sources = SOURCES[:3] if args.websites_only else SOURCES[3:] if args.notes_only else SOURCES
    for brand, name, source in sources:
        brands.append(brand_record(brand, name, source))
        products.extend(shop_products(brand, source) if brand not in {'medium-well', 'cdou'} else note_products(brand, source))
    DATA.mkdir(parents=True, exist_ok=True)
    label = 'websites' if args.websites_only else 'notes' if args.notes_only else 'catalog'
    output = DATA / label
    entries = [b['avatar'] for b in brands if b['avatarKind'] != 'official-wordmark-screenshot']
    entries += [image for product in products for image in product['images']]
    if args.download:
        results = []
        with ThreadPoolExecutor(max_workers=args.workers) as executor:
            jobs = [executor.submit(download, entry) for entry in entries]
            for job in as_completed(jobs):
                result = job.result()
                results.append(result)
                if len(results) % 40 == 0 or result['status'] == 'failed':
                    print(f'{len(results)}/{len(entries)} images; latest={result["status"]} {result["localPath"]}', flush=True)
        results.sort(key=lambda e: e['localPath'])
        (DATA / (label + '-assets.json' if label != 'catalog' else 'assets.json')).write_text(json.dumps(results, ensure_ascii=False, indent=2) + '\n')
        print(f'Downloaded {sum(r["status"] == "downloaded" for r in results)}/{len(results)} images', flush=True)
    catalog = dict(schemaVersion=1, capturedAt=datetime.now(timezone.utc).isoformat(),
                   brands=brands, products=products,
                   notes=['Official website prices are USD as confirmed in the browser market selector and product display.',
                          'Editorial concept names and CNY prices are generated demo values, not verified merchandise or offers.',
                          'No app-only purchase links, inventories or SKUs have been inferred. Missing sku/options are null.'])
    output.with_suffix('.json').write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + '\n')
    print(f'Saved {len(brands)} brands, {len(products)} products to {output}.json', flush=True)


if __name__ == '__main__':
    main()
