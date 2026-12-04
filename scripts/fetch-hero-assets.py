"""Fetch the 17 explicitly selected Unsplash demo photographs into local assets.

One-time authoring utility, never a runtime dependency. Source pages were checked
for the free Unsplash license. Keep the provenance JSON with the downloaded art.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json

ROOT = Path(__file__).resolve().parents[1]
SELECTION = [
    ('woman-wearing-coat-aHm10GVjiPg', 'Keith Morales', 'Architectural coat silhouette in a fashion portrait'),
    ('woman-in-yellow-dress-with-colorful-fans-G0-DoiEEgJM', 'Marina Nazina', 'Yellow dress and colorful sculptural fans'),
    ('a-woman-in-a-beige-dress-and-coat-walks-outdoors-Jbw7IxgA87k', 'amin naderloei', 'A woman walking outdoors in a flowing beige outfit'),
    ('a-close-up-view-of-a-white-fabric-hFvWfVxHlaY', 'Susan Wilkinson', 'Champagne silk folds in natural light'),
    ('a-person-wearing-a-colorful-dress-co60T2rOIHE', 'Bereczki Domokos', 'Colorful contemporary dress, fashion portrait'),
    ('young-woman-in-a-pink-furry-coat-and-dress-OhWyJ0Ec3xQ', 'Liviu Boldis', 'A soft pink coat and dress in an editorial portrait'),
    ('a-woman-in-a-trench-coat-posing-for-a-picture-L0UEzixY27s', 'Gabriel Dizzi', 'Trench coat and expressive fashion styling'),
    ('a-woman-poses-elegantly-in-a-colorful-dress-i20U__s0Kj8', 'Shiv Narayan Das', 'A colorful dress in an outdoor fashion portrait'),
    ('a-close-up-view-of-a-silver-fabric-YuoaQtYPdqE', 'Susan Wilkinson', 'Sculptural silver silk texture'),
    ('a-boutique-clothing-store-interior-with-dresses-and-accessories-wNudbCFp78k', 'Caroline Badran', 'Dresses and accessories inside a boutique'),
    ('a-close-up-view-of-a-yellow-fabric-Sgy927c5HWY', 'Sonia', 'Yellow silk, light and shadow'),
    ('woman-wearing-coat--nR-gvvcmw0', 'Annie Spratt', 'Vintage monochrome coat portrait'),
    ('woman-in-long-coat-on-sidewalk-4voAN6O9KAw', 'Jon Tyson', 'A long textured coat on a city sidewalk'),
    ('a-woman-in-a-hijab-and-loose-clothing-sits-gracefully-j3Gg3CMiyzs', 'Sẹ́gun Toríọlá', 'A seated fashion portrait with flowing layers'),
    ('a-clothing-store-with-clothes-on-racks-and-a-mirror-Ws0skj_Zzrg', 'Marcin Dyguda', 'A clothing studio with rails and a mirror'),
    ('stylish-boutique-interior-with-clothing-racks-plants-and-warm-lighting-uNnx31GSPxk', 'Jie Yeu Teoh', 'Warm light and curated rails in a boutique'),
    ('clothing-racks-filled-with-colorful-garments-in-a-store-Kaqi_fX8LfE', 'Farida Tania', 'Colorful garments arranged on boutique rails'),
]


# Exact image links discovered on the public source pages, not guessed IDs.
# Download directly from the published image CDN; no page scraping at runtime.
IMAGE_PATHS = [
    'photo-1559475492-145fc3848552', 'photo-1768089499977-b0cf36a14f78',
    'photo-1764179690247-df7f4014def7', 'photo-1631737859822-d954fbb08f5f',
    'photo-1666635228066-b2638dbe6503', 'photo-1775036191153-fec28994d5fc',
    'photo-1724709972210-4beb408de580', 'photo-1743015854594-f0233225c7d5',
    'photo-1631663026562-1f55f0ecac3e', 'photo-1769107805511-0bb7075fca27',
    'photo-1719059821311-f2bfafcdcba2', 'photo-1566211312622-ec376ba372b4',
    'photo-1795061137070-c3186caa561d', 'photo-1772714601002-fbb0fea8a911',
    'photo-1726128449240-6569b63355d2', 'photo-1784537642955-9d371c0cbf91',
    'photo-1776000680544-ebf0989a71df',
]


def download(entry):
    number, (slug, author, alt) = entry
    source = 'https://unsplash.com/photos/' + slug
    image_url = 'https://images.unsplash.com/' + IMAGE_PATHS[number - 1] + '?' + urlencode({'fit': 'crop', 'w': 720, 'h': 960, 'q': 82, 'fm': 'webp'})
    with urlopen(Request(image_url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=35) as response:
        content = response.read()
    if content[:4] != b'RIFF' or content[8:12] != b'WEBP':
        raise ValueError(f'Not a WebP file: {source}')
    path = f'public/assets/hero/hero-{number:02d}.webp'
    (ROOT / path).write_bytes(content)
    return {'id': f'hero-{number:02d}', 'path': '/' + path.removeprefix('public/'), 'source': source, 'downloadUrl': image_url, 'author': author, 'alt': alt, 'license': 'Unsplash License', 'licenseUrl': 'https://unsplash.com/license', 'usage': 'Illustrative editorial demo mood image; not a real Sidewalk brand, designer or Shanghai studio endorsement', 'bytes': len(content)}


if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=4) as pool:
        entries = list(pool.map(download, enumerate(SELECTION, 1)))
    (ROOT / 'public/assets/hero/sources.json').write_text(json.dumps(entries, ensure_ascii=False, indent=2) + '\n')
    print(f'Downloaded {len(entries)} individually sourced local Hero images ({sum(e["bytes"] for e in entries):,} bytes).')
