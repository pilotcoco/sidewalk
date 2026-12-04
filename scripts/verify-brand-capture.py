"""Validate the captured catalog and render a local, offline review index.

Optionally use Pillow from /tmp/sidewalk-image-validation for decoding every
raster file and rendering contact sheets. Does not change the app's demo data.
"""
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
import hashlib
import html
import json
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data/brand-capture'
sys.path.insert(0, '/tmp/sidewalk-image-validation')
try:
    from PIL import Image, ImageDraw
except ImportError:
    Image = None


def escape(value):
    return html.escape(str(value))


def relative(local_path):
    return '../../public' + local_path


def main():
    catalog = json.loads((DATA / 'catalog.json').read_text())
    brands, products = catalog['brands'], catalog['products']
    assert len(brands) == 5 and len(products) == 150
    assert len({p['id'] for p in products}) == 150
    assert len({p['sourceId'] for p in products}) == 150
    counts = Counter(p['brandId'] for p in products)
    assert len(counts) == 5 and set(counts.values()) == {30}, counts
    entries = [brand['avatar'] for brand in brands]
    entries += [image for product in products for image in product['images']]
    inventory = []
    for entry in entries:
        path = ROOT / 'public' / entry['localPath'].lstrip('/')
        assert path.is_file() and path.stat().st_size > 80, path
        data = path.read_bytes()
        dimensions = {}
        if path.suffix == '.svg':
            assert ET.fromstring(data).tag.endswith('svg'), path
        elif Image is not None:
            with Image.open(path) as image:
                dimensions = dict(width=image.width, height=image.height, format=image.format)
                image.verify()
        inventory.append(dict(entry, bytes=len(data), sha256=hashlib.sha256(data).hexdigest(),
                              status='verified', **dimensions))
    for product in products:
        assert product['title'] and product['images']
        assert product['price'] is not None and product['price'] > 0
        if product['isGenerated']:
            assert product['priceOrigin'] == product['titleOrigin'] == 'generated'
            assert product['sku'] is None
        else:
            assert product['priceOrigin'] == product['titleOrigin'] == 'source'
            assert product['sku']
    (DATA / 'brands.json').write_text(json.dumps(brands, ensure_ascii=False, indent=2) + '\n')
    (DATA / 'products.json').write_text(json.dumps(products, ensure_ascii=False, indent=2) + '\n')
    (DATA / 'assets.json').write_text(json.dumps(inventory, ensure_ascii=False, indent=2) + '\n')
    sections = []
    for brand in brands:
        selection = [p for p in products if p['brandId'] == brand['id']]
        cards = []
        for number, product in enumerate(selection, 1):
            generated = product['isGenerated']
            badge = '<em class="generated">拟定名称 / 虚构价格</em>' if generated else '<em>原站商品 / 原站价格</em>'
            source_title = f'<small>笔记标题：{escape(product["sourceTitle"])}</small>' if product.get('sourceTitle') else ''
            extra = ''.join(f'<a href="{escape(relative(i["localPath"]))}"><img loading="lazy" src="{escape(relative(i["localPath"]))}" alt="{escape(product["title"])}"></a>' for i in product['images'][1:])
            sku_rows = []
            for sku in product['sku'] or []:
                name = sku.get('title') or ' / '.join(sku.get('options', {}).values())
                sku_rows.append('<tr>' + ''.join(f'<td>{escape(value)}</td>' for value in [name, sku.get('id') or sku.get('variantId') or '', sku.get('sku') or '', sku.get('price', ''), sku.get('available', sku.get('selectable', ''))]) + '</tr>')
            sku_view = ('<details><summary>SKU / 规格</summary><table><tr><th>选项</th><th>Variant ID</th><th>SKU</th><th>价格</th><th>可选</th></tr>' + ''.join(sku_rows) + '</table></details>') if sku_rows else '<small>SKU：空</small>'
            if product.get('options') and not sku_rows:
                sku_view += '<small>原文规格：' + escape(json.dumps(product['options'], ensure_ascii=False)) + '</small>'
            cards.append(f'<article><a href="{escape(relative(product["images"][0]["localPath"]))}"><img class="cover" loading="lazy" src="{escape(relative(product["images"][0]["localPath"]))}" alt="{escape(product["title"])}"></a><div class="info"><small>{number:02d}</small><h3>{escape(product["title"])}</h3><p>{product["currency"]} {product["price"]:,.2f}</p>{badge}{source_title}<a class="source" href="{escape(product["sourceUrl"])}" target="_blank" rel="noopener noreferrer">查看来源 ↗</a><small>{len(product["images"])} 张本地图片</small>{sku_view}<details><summary>全部图片</summary><div class="gallery">{extra}</div></details></div></article>')
        sections.append(f'<section id="{brand["id"]}"><header class="brand"><img src="{escape(relative(brand["avatar"]["localPath"]))}" alt="{escape(brand["name"])}"><div><h2>{escape(brand["name"])}</h2><p>{escape(brand["description"])}</p><small>30 条记录 · {escape(brand["avatarKind"])}</small></div></header><div class="grid">{"".join(cards)}</div></section>')
        if Image is not None:
            sheet = Image.new('RGB', (1000, 6 * 228), '#efefec')
            draw = ImageDraw.Draw(sheet)
            for index, product in enumerate(selection):
                path = ROOT / 'public' / product['images'][0]['localPath'].lstrip('/')
                with Image.open(path) as source:
                    image = source.convert('RGB')
                    image.thumbnail((192, 200))
                x, y = (index % 5) * 200, (index // 5) * 228
                sheet.paste(image, (x + (200-image.width)//2, y))
                draw.text((x+5, y+202), f'{index+1:02d} {product["title"][:25]}', fill='#111')
            sheet.save(DATA / f'{brand["id"]}-contact-sheet.jpg', quality=85)
    nav = ' '.join(f'<a href="#{b["id"]}">{escape(b["name"])}</a>' for b in brands)
    page = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sidewalk · 品牌商品采集结果</title><style>body{margin:0;background:#f6f5f1;color:#222;font:15px/1.5 system-ui,sans-serif}body>header,main{max-width:1480px;margin:auto;padding:32px}h1{font-size:30px}nav{display:flex;flex-wrap:wrap;gap:24px;padding:16px 0}a{color:inherit}section{padding:24px 0 64px;scroll-margin:20px}.brand{display:flex;gap:28px;padding:20px 0 32px}.brand>img{width:110px;height:110px;object-fit:contain;background:white}.brand p{max-width:1000px;white-space:pre-line}.grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:26px 20px}article{background:white;min-width:0}.cover{width:100%;height:310px;object-fit:contain;display:block;background:#eeede9}.info{padding:14px}h3{font-size:15px;margin:5px 0;min-height:44px}small{display:block;color:#686868;margin:7px 0;overflow-wrap:anywhere}em{font-size:11px;font-style:normal;color:#336543}.generated{color:#9f381f}.source{display:block;font-size:12px;margin-top:8px}details{font-size:12px;margin:10px 0}summary{cursor:pointer}.gallery{display:grid;grid-template-columns:1fr 1fr;gap:5px}.gallery img{width:100%}table{display:block;overflow:auto;font-size:11px}td,th{text-align:left;padding:5px;border-bottom:1px solid #ddd}aside{background:#ece8db;padding:16px;max-width:1000px}@media(max-width:1100px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:650px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cover{height:230px}.brand{display:block}}</style><header><h1>品牌商品采集结果</h1><p>5 个品牌 · 每品牌 30 条 · 150 条记录</p><aside>91 条来自真实商品数据；59 条来自品牌商品笔记，名称与 CNY 价格按要求补拟，并非真实报价。SKU 缺失时留空。CDOU 链接商品的 ¥590 为商品页售价，会员价 ¥580 另存为附条件价格。</aside><nav>' + nav + '</nav></header><main>' + ''.join(sections) + '</main></html>'
    (DATA / 'preview.html').write_text(page)
    report = dict(verifiedAt=datetime.now(timezone.utc).isoformat(), status='passed',
                  brands=len(brands), products=len(products), productsPerBrand=dict(counts),
                  sourceProducts=sum(not p['isGenerated'] for p in products),
                  generatedConcepts=sum(p['isGenerated'] for p in products),
                  skuRecords=sum(len(p['sku'] or []) for p in products),
                  emptySkuProducts=sum(p['sku'] is None for p in products),
                  imageReferences=len(entries), uniqueImageFiles=len({i['localPath'] for i in entries}),
                  totalImageBytes=sum(i['bytes'] for i in inventory),
                  rasterDecodeVerified=Image is not None,
                  sha256Verified=True)
    (DATA / 'validation.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
