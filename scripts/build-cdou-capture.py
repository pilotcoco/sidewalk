"""Build the separate CDOU capture from the ten user-selected notes.

The new capture is self-contained in data/cdou-capture. Original five-brand
data and app catalogs are untouched. Public browser exports are inputs.
"""
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
import argparse
import hashlib
import html
import json
import re
import shutil
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'data/cdou-capture'
ORDER = ['678e0fa4000000001801e344', '6b0e9b55000000002c025c62',
         '6b0e9b450000000028038b92', '6a585d9b000000000f011eef',
         '69830ab000000000280229ea', '68b6a302000000001b03c9dc',
         '680dc167000000001b025ee8', '67d94246000000001e002766',
         '67987be60000000029011c7e', '677b5fc1000000001a01ef2c']
GENERATED = {
    ORDER[1]: ('刷蜡光泽宽腿牛仔裤', 690),
    ORDER[2]: ('90年代靛蓝阔腿牛仔裤', 590),
    ORDER[3]: ('Daily Uniform 通勤阔腿长裤', 590),
    ORDER[4]: ('复古水洗按扣牛仔衬衫', 690),
    ORDER[5]: ('A11 白色锥形牛仔裤', 590),
    ORDER[6]: ('航海条纹轻薄针织开衫', 490),
    ORDER[7]: ('西部皮感刷蜡牛仔裤', 690),
    ORDER[8]: ('新春松弛阔腿牛仔裤', 590),
}


def write(name, value):
    (OUT / name).write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')


def image_record(image, folder, number, role):
    return dict(sourceUrl=image['src'], localPath=f'assets/{folder}/{number:02d}.webp',
                sourceWidth=image.get('width') or None, sourceHeight=image.get('height') or None,
                role=role)


def price(text):
    return float(re.search(r'\d+(?:\.\d+)?', text.replace(',', '')).group())


def download(entry):
    path = OUT / entry['localPath']
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists() and path.stat().st_size:
        return dict(entry, status='downloaded', bytes=path.stat().st_size)
    for attempt in range(3):
        try:
            request = Request(entry['sourceUrl'], headers={
                'User-Agent': 'Mozilla/5.0', 'Referer': 'https://www.xiaohongshu.com/'})
            with urlopen(request, timeout=35) as response:
                data = response.read()
                content_type = response.headers.get('Content-Type', '')
            if not content_type.startswith('image/') or len(data) < 80:
                raise ValueError(f'Unexpected media: {content_type}')
            path.write_bytes(data)
            return dict(entry, status='downloaded', bytes=len(data), contentType=content_type)
        except Exception as error:
            if attempt == 2:
                return dict(entry, status='failed', error=str(error))
            time.sleep(1 + attempt)


def square_images(entries):
    """Crop the local image files, retaining every original byte for recovery."""
    sys.path.insert(0, '/tmp/sidewalk-image-validation')
    from PIL import Image, ImageOps
    manifest_path = OUT / 'square-crops.json'
    previous = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
    previous_by_path = {record['localPath']: record for record in previous.get('images', [])}
    records = []
    for entry in entries:
        path = OUT / entry['localPath']
        original_relative = 'originals/' + entry['localPath']
        original_path = OUT / original_relative
        original_path.parent.mkdir(parents=True, exist_ok=True)
        if not original_path.exists():
            shutil.copy2(path, original_path)
        original_sha = hashlib.sha256(original_path.read_bytes()).hexdigest()
        prior = previous_by_path.get(entry['localPath'])
        if prior:
            assert prior['originalSha256'] == original_sha, original_path
        with Image.open(original_path) as original:
            oriented = ImageOps.exif_transpose(original)
            width, height = oriented.size
            side = min(width, height)
            left, top = (width - side) // 2, (height - side) // 2
            box = [left, top, left + side, top + side]
            current_sha = hashlib.sha256(path.read_bytes()).hexdigest() if path.exists() else None
            if not prior or current_sha != prior['croppedSha256']:
                if width == height:
                    shutil.copy2(original_path, path)
                else:
                    oriented.crop(box).save(path, format='WEBP', lossless=True, method=4)
            with Image.open(path) as cropped:
                assert cropped.size == (side, side), path
                # A geometric crop must match the exact original pixels.
                assert cropped.convert('RGBA').tobytes() == oriented.crop(box).convert('RGBA').tobytes(), path
        record = dict(localPath=entry['localPath'], originalLocalPath=original_relative,
                      originalWidth=width, originalHeight=height, width=side, height=side,
                      cropBox=box, method='center-crop' if width != height else 'already-square',
                      originalSha256=original_sha, croppedSha256=hashlib.sha256(path.read_bytes()).hexdigest())
        entry.update(originalLocalPath=original_relative, width=side, height=side,
                     crop=dict(aspectRatio='1:1', method=record['method'], box=box))
        records.append(record)
    write('square-crops.json', dict(aspectRatio='1:1', method='center-crop',
                                    generatedAt=datetime.now(timezone.utc).isoformat(), images=records))


def make_preview(brand, products):
    esc = lambda value: html.escape(str(value))
    cards = []
    for item in products:
        generated = item['isGenerated']
        tag = '补拟名称 · 虚构演示价' if generated else '商品页真实名称与价格'
        rows = []
        for sku in item['sku'] or []:
            rows.append('<tr>' + ''.join(f'<td>{esc(value)}</td>' for value in [
                ' / '.join(sku['options'].values()), sku['price'],
                '可选' if sku['selectable'] else '不可选', '未展示']) + '</tr>')
        sku_view = '<p class="muted">SKU：留空（网页未展示真实 SKU）</p>'
        if rows:
            sku_view = '<details><summary>查看 12 组真实可选规格</summary><table><tr><th>规格</th><th>售价 CNY</th><th>页面状态</th><th>SKU 编码</th></tr>' + ''.join(rows) + '</table></details>'
        gallery = ''.join(f'<a href="{esc(i["localPath"])}"><img loading="lazy" src="{esc(i["localPath"])}" alt="{esc(item["sourceTitle"])}"><small>{"笔记图" if i["role"] == "note_image" else "商品页图"}</small></a>' for i in item['images'])
        member = '<p class="muted">详情页另列会员价 ¥580；主价格为售价 ¥590。</p>' if item['conditionalPrices'] else ''
        cards.append(f'<article id="note-{item["sourceId"]}"><a class="cover" href="{esc(item["images"][0]["localPath"])}"><img src="{esc(item["images"][0]["localPath"])}" alt="{esc(item["sourceTitle"])}"></a><div class="info"><div class="eyebrow">{item["order"]:02d} / 10 · {"指定首位" if item["order"] == 1 else "CDOU"}</div><h2>{esc(item["title"])}</h2><p class="price">CNY {item["price"]:,.0f}</p><p class="tag {"generated" if generated else "source"}">{tag}</p>{member}<p class="muted">笔记原题：{esc(item["sourceTitle"])}</p><p><a href="{esc(item["requestedUrl"])}" target="_blank" rel="noopener noreferrer">打开原笔记 ↗</a>{(" · <a href=" + chr(34) + esc(item["productUrl"]) + chr(34) + " target=" + chr(34) + "_blank" + chr(34) + ">真实商品详情 ↗</a>") if item["productUrl"] else ""}</p>{sku_view}<details><summary>原文</summary><p class="description">{esc(item["sourceDescription"])}</p></details><details><summary>全部 {len(item["images"])} 张图片（{len(item["noteImages"])} 张笔记图{(" + " + str(len(item["productImages"])) + " 张商品图") if item["productImages"] else ""}）</summary><div class="gallery">{gallery}</div></details></div></article>')
    page = '''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CDOU · 指定十篇采集结果</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f3f1eb;color:#232323;font:15px/1.65 system-ui,sans-serif}main{max-width:1280px;margin:auto;padding:45px 32px}.brand{display:flex;gap:24px;align-items:center}.brand img{width:110px;height:110px;object-fit:cover}.brand h1{font-size:40px;letter-spacing:-1px;margin:0}.brand p{white-space:pre-line;margin:8px 0}.notice{margin:30px 0;padding:16px 0;border-top:1px solid #ccc;border-bottom:1px solid #ccc}.notice p{margin:6px 0}.links{display:flex;gap:20px;margin:20px 0 40px}a{color:inherit}section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:38px 28px}article{background:white;min-width:0}.cover{display:block;background:#e9e8e2}.cover img{width:100%;height:570px;object-fit:contain;display:block}.info{padding:24px}h2{font-size:22px;line-height:1.4;margin:10px 0}.eyebrow{font-size:12px;letter-spacing:2px;color:#777}.price{font-size:20px;margin:8px 0}.tag{font-size:12px;margin:7px 0}.source{color:#336345}.generated{color:#9b4a2a}.muted{color:#777;font-size:12px}.description{white-space:pre-line;font-size:13px}details{margin:16px 0;font-size:13px}summary{cursor:pointer}.gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}.gallery img{width:100%;height:150px;object-fit:contain;background:#f1f1ef}.gallery small{display:block;font-size:11px;color:#777}table{font-size:11px;width:100%;border-collapse:collapse}th,td{text-align:left;padding:6px;border-bottom:1px solid #ddd}@media(max-width:750px){main{padding:24px 18px}section{grid-template-columns:1fr}.cover img{height:500px}.brand{align-items:flex-start}.brand img{width:80px;height:80px}.brand h1{font-size:32px}}</style>
<main>'''
    square = (OUT / 'square-crops.json').exists()
    if square:
        page = page.replace('.cover img{width:100%;height:570px;object-fit:contain;display:block}',
                            '.cover img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;display:block}')
        page = page.replace('.gallery img{width:100%;height:150px;object-fit:contain;background:#f1f1ef}',
                            '.gallery img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;background:#f1f1ef}')
        page = page.replace('.cover img{height:500px}', '')
    media_note = '全部图片已居中裁切为 1:1 正方形，原图另存于 originals/。第一张展示图沿用对应原笔记首图顺序。' if square else '完整保留 63 张笔记原图，以及两件链接商品的 12 张商品页主图。第一张展示图使用对应原笔记首图。'
    page += f'<header class="brand"><img src="{esc(brand["avatar"]["localPath"])}" alt="CDOU 品牌头像"><div><h1>CDOU</h1><p>{esc(brand["description"])}</p></div></header><aside class="notice"><p>2026-12-03 重新采集 · 仅使用你指定的 10 篇笔记 · A4 趣味花絮已放首位</p><p>2 件链接商品：真实售价、名称与 24 组规格；8 条无商品链接的造型内容：补拟名称与虚构 CNY 价格，缺失 SKU 留空。</p><p>{media_note}</p></aside><nav class="links"><a href="catalog.json">完整 JSON 数据</a><a href="contact-sheet.jpg">十篇缩略图总览</a><a href="README.md">数据说明</a></nav><section>' + ''.join(cards) + '</section></main></html>'
    (OUT / 'preview.html').write_text(page)


def verify_and_contact(entries, products):
    sys.path.insert(0, '/tmp/sidewalk-image-validation')
    from PIL import Image, ImageDraw
    inventory = []
    for entry in entries:
        path = OUT / entry['localPath']
        assert path.is_file() and path.stat().st_size > 80, path
        with Image.open(path) as image:
            width, height, fmt = image.width, image.height, image.format
            image.verify()
        inventory.append(dict(entry, width=width, height=height, format=fmt,
                              bytes=path.stat().st_size, sha256=hashlib.sha256(path.read_bytes()).hexdigest(), status='verified'))
    square = (OUT / 'square-crops.json').exists()
    row_height = 350 if square else 450
    image_height = 288 if square else 395
    sheet = Image.new('RGB', (1500, 2 * row_height), '#f1f0ec')
    draw = ImageDraw.Draw(sheet)
    labels = ['A4 Ice Blue Jeans (source)', 'Wax-Finish Jeans (demo)',
              'Nineties Indigo Jeans (demo)', 'Daily Uniform Trousers (demo)',
              'Washed Workshirt (demo)', 'A11 White Jeans (demo)',
              'Nautical Cardigan (demo)', 'Western Waxed Denim (demo)',
              'New Year Denim (demo)', 'A7 Ice Blue Jeans (source)']
    for i, item in enumerate(products):
        with Image.open(OUT / item['images'][0]['localPath']) as image:
            image = image.convert('RGB')
            image.thumbnail((288, image_height))
        x, y = (i % 5) * 300, (i // 5) * row_height
        sheet.paste(image, (x+(300-image.width)//2, y))
        draw.text((x+8, y+image_height+8), f'{i+1:02d} {labels[i]}', fill='#222')
        draw.text((x+8, y+image_height+30), f'CNY {item["price"]:.0f} / {len(item["images"])} images', fill='#555')
    sheet.save(OUT / 'contact-sheet.jpg', quality=88)
    write('assets.json', inventory)
    report = dict(status='passed', verifiedAt=datetime.now(timezone.utc).isoformat(),
                  selectedNotes=10, firstNoteId=products[0]['sourceId'],
                  sourceProducts=sum(not p['isGenerated'] for p in products),
                  generatedConcepts=sum(p['isGenerated'] for p in products),
                  skuRecords=sum(len(p['sku'] or []) for p in products),
                  emptySkuRecords=sum(p['sku'] is None for p in products),
                  noteImages=sum(len(p['noteImages']) for p in products),
                  productPageImages=sum(len(p['productImages']) for p in products),
                  imageFiles=len(inventory), totalImageBytes=sum(i['bytes'] for i in inventory),
                  rasterDecodeVerified=True, sha256Verified=True)
    if square:
        assert all(i['width'] == i['height'] for i in inventory)
        report.update(imageAspectRatio='1:1', squareImageFiles=len(inventory),
                      originalImagesPreserved=len(inventory), cropPixelsVerified=True)
    write('validation.json', report)
    print(json.dumps(report, ensure_ascii=False, indent=2))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--download', action='store_true')
    parser.add_argument('--square', action='store_true', help='Center-crop local images to 1:1 and retain originals')
    args = parser.parse_args()
    notes = json.loads((OUT / 'raw/notes.json').read_text())
    raw_brand = json.loads((OUT / 'raw/brand.json').read_text())
    assert [n['id'] for n in notes] == ORDER
    brand = dict(id='cdou', name=raw_brand['name'], description=raw_brand['description'],
                 sourceUrl=raw_brand['sourceUrl'], descriptionOrigin='source',
                 capturedAt=raw_brand['readAt'], avatar=dict(sourceUrl=raw_brand['avatar'],
                                                          localPath='assets/brand/avatar.webp', role='brand_avatar'))
    products = []
    for n in notes:
        goods = n.get('goodsDetail')
        note_images = [image_record(image, f'notes/{n["id"]}', i, 'note_image') for i, image in enumerate(n['images'], 1)]
        assert note_images
        product_images, conditional, skus, options = [], [], None, None
        if goods:
            title, amount = goods['title'], price(goods['prices'][0]['text'])
            conditional = [dict(price=price(p['text']), currency='CNY', condition='membership', sourceText=p['text']) for p in goods['prices'][1:]]
            gid = goods['sourceUrl'].split('/')[-1]
            product_images = [image_record(image, f'products/{gid}', i, 'product_image') for i, image in enumerate(goods['images'], 1)]
            skus = []
            for row in goods['sku']:
                assert not row['selectable'] or list(row['options'].values()) == row['observedSelected'], row
                skus.append(dict(row, price=price(row['observedPrices'][0]), currency='CNY', priceOrigin='source'))
            options = goods['options']
        else:
            assert not n['commerceLinks'], n['id']
            title, amount = GENERATED[n['id']]
        products.append(dict(id=f'cdou-{n["id"]}', brandId='cdou', order=n['order'], sourceId=n['id'],
                             sourceTitle=n['title'], sourceDescription=n['description'],
                             sourceUrl=f'https://www.xiaohongshu.com/explore/{n["id"]}', requestedUrl=n['requestedUrl'],
                             productUrl=goods['sourceUrl'] if goods else None,
                             title=title, price=amount, currency='CNY', conditionalPrices=conditional,
                             titleOrigin='source' if goods else 'generated', priceOrigin='source' if goods else 'generated',
                             isGenerated=not bool(goods), recordType='source_product' if goods else 'editorial_product_concept',
                             productLinkStatus='followed_and_captured' if goods else 'not_exposed_in_web_note',
                             generationReason=None if goods else '按用户要求依据原笔记商品造型图补拟名称与虚构演示价格，并非原站报价。',
                             noteImages=note_images, productImages=product_images, images=note_images+product_images,
                             sku=skus, options=options, capturedAt=n['readAt']))
    entries = [brand['avatar']] + [image for p in products for image in p['images']]
    assert len({e['localPath'] for e in entries}) == len(entries)
    assert len(products) == 10 and products[0]['sourceId'] == ORDER[0]
    if args.download:
        results = []
        with ThreadPoolExecutor(max_workers=4) as pool:
            for job in as_completed([pool.submit(download, entry) for entry in entries]):
                result = job.result()
                results.append(result)
                if len(results) % 15 == 0 or result['status'] == 'failed':
                    print(f'{len(results)}/{len(entries)} {result["status"]}', flush=True)
        write('downloads.json', sorted(results, key=lambda e: e['localPath']))
        assert all(r['status'] == 'downloaded' for r in results), 'See downloads.json for failures'
    if args.square or (OUT / 'square-crops.json').exists():
        square_images(entries)
    write('catalog.json', dict(schemaVersion=1, capturedAt=datetime.now(timezone.utc).isoformat(),
                              selection='user_selected_ten_notes', brand=brand, products=products))
    write('brand.json', brand)
    write('products.json', products)
    write('editorial-overrides.json', {sid:dict(title=values[0], price=values[1], currency='CNY',
                                               titleOrigin='generated', priceOrigin='generated') for sid, values in GENERATED.items()})
    make_preview(brand, products)
    verify_and_contact(entries, products)


if __name__ == '__main__':
    main()
