"""Download a curated, explicitly licensed set of shared product demo photographs.

Authoring utility only; no runtime networking. The source pages and image links
were checked directly on Unsplash. Images illustrate fictional demo garments.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

ROOT = Path(__file__).resolve().parents[1]
RECORDS = [
    ('shirt-01', 'photo-1603252110971-b8a57087be18', 'white-button-up-shirt-hanging-on-black-metal-bar-2yJFGX0tB-U', 'Nimble Made', 'White button-front shirt, illustrative sample'),
    ('shirt-02', 'photo-1722310752951-4d459d28c678', 'a-white-t-shirt-hanging-on-a-white-wall-fiA7sq2PdnQ', 'Jonathan Mattson', 'A white cotton T-shirt hanging on a light wall'),
    ('shirt-03', 'photo-1604898426743-ed3d1ace7bf6', 'black-crew-neck-shirt-on-white-plastic-clothes-hanger-h9PloDS-r_U', '420 FourTwoO', 'A dark T-shirt on a hanger'),
    ('shirt-04', 'photo-1579664531470-ac357f8f8e2b', 'white-dress-shirt-hanging-on-clothes-hanger-e8sbQNYEwX8', 'Fallon Michael', 'White shirt against a dark backdrop'),
    ('shirt-05', 'photo-1511500587571-7b710abffba7', 'white-crew-neck-shirt-on-hanger-phCxp0DLd4c', 'charlesdeluvio', 'A white cotton top on a hanger'),
    ('trousers-01', 'photo-1789110853687-71692f0e86be', 'woman-in-white-shirt-and-trousers-Ok9zDSlE2bI', 'engin akyurt', 'Linen wide-leg trousers, studio view'),
    ('trousers-02', 'photo-1789110520148-bb52ba37759b', 'brown-linen-trousers-with-drawstring-waist-bFCroqT-RO8', 'engin akyurt', 'Brown drawstring trousers, studio view'),
    ('trousers-03', 'photo-1493357335960-4583bfa6f8d9', 'person-wearing-gray-dress-pants-with-camera-kg3N8vqvMd8', 'Clem Onojeghuo', 'Relaxed gray tailored trousers'),
    ('dress-01', 'photo-1760097679488-f808c6aca11d', 'blue-floral-dress-hanging-on-a-rack-outdoors-clothesline-2EKY6Nrm6cQ', 'mdreza jalali', 'Blue floral dress in dappled daylight'),
    ('dress-02', 'photo-1794180487902-d8f7b8e024dc', 'orange-dress-on-clothing-rack-Fsg5b9MfuXo', 'Noah Page', 'Orange dress hanging by a window'),
    ('dress-03', 'photo-1591221662157-6f62de5508eb', 'white-floral-lace-sleeveless-dress-B_P6nONZk58', 'Cate Bligh', 'Pale lace dress on a hanger'),
    ('shoes-01', 'photo-1622012339635-9b94f510443b', 'person-wearing-black-leather-shoes-jvFTj_OKVHQ', 'Sindy Süßengut', 'Black Mary Jane shoes, illustrative sample'),
]


def download(record):
    name, image_id, slug, author, alt = record
    url = 'https://images.unsplash.com/' + image_id + '?' + urlencode({'w': 900, 'h': 1125, 'fit': 'crop', 'fm': 'webp', 'q': 84})
    with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40) as response:
        content = response.read()
    assert content[:4] == b'RIFF' and content[8:12] == b'WEBP', name
    path = '/assets/shared/products/' + name + '.webp'
    (ROOT / 'public' / path.lstrip('/')).write_bytes(content)
    return dict(path=path, source='https://unsplash.com/photos/' + slug, author=author, alt=alt, downloadUrl=url, license='Unsplash License', licenseUrl='https://unsplash.com/license', usage='Shared illustrative demo product photography; no endorsement or actual SKU claim', generator='scripts/fetch-storefront-assets.py', bytes=len(content))


if __name__ == '__main__':
    folder = ROOT / 'public/assets/shared/products'
    folder.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        records = list(pool.map(download, RECORDS))
    (folder / 'sources.json').write_text(json.dumps(records, ensure_ascii=False, indent=2) + '\n')
    manifest_path = ROOT / 'public/assets/manifest.json'
    manifest = {entry['path']: entry for entry in json.loads(manifest_path.read_text())}
    manifest.update({entry['path']: entry for entry in records})
    manifest['/assets/shared/products/sources.json'] = dict(path='/assets/shared/products/sources.json', source='Curated product photo provenance metadata', generator='scripts/fetch-storefront-assets.py', usage='Provenance metadata, not an image')
    manifest_path.write_text(json.dumps(list(manifest.values()), ensure_ascii=False, indent=2) + '\n')
    print(f'Downloaded {len(records)} shared local product photos ({sum(r["bytes"] for r in records):,} bytes).')
