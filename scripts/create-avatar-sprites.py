"""Original pixel fashion studies; regenerate avatar PNGs only, never catalog data.

32x64 RGBA layers; 5 columns (idle + 4 walking poses), 2 rows (front/back).
Uses only Python's standard library. No external art or image transformations.
"""
from pathlib import Path
import json, struct, zlib

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'public/assets'
W, H = 32, 64

def rgba(hex_color):
    return tuple(int(hex_color.lstrip('#')[i:i+2],16) for i in (0,2,4)) + (255,)

def shade(color, amount):
    return tuple(max(0,min(255,v+amount)) for v in rgba(color)[:3])+(255,)

def frame(kind, color, pose, back=False):
    pixels = [[(0,0,0,0) for _ in range(W)] for _ in range(H)]
    c, dark, light = rgba(color), shade(color,-25), shade(color,18)
    left, right = [(0,0),(1,-1),(0,0),(-1,1),(0,0)][pose]
    def rect(x,y,w,h,col):
        for yy in range(max(0,y),min(H,y+h)):
            for xx in range(max(0,x),min(W,x+w)): pixels[yy][xx]=col
    if kind == 'body':
        rect(13,7,6,1,c); rect(12,8,8,8,c); rect(13,16,6,1,c)
        rect(15,17,3,3,c); rect(11,20,10,15,c)
        rect(8,22+left,3,16,c); rect(21,22+right,3,16,c)
        rect(8,37+left,2,3,dark); rect(22,37+right,2,3,dark)
        rect(11,35,4,23+left,c); rect(18,35,4,23+right,c)
        rect(11,35,1,23+left,dark); rect(18,35,1,23+right,dark)
        rect(11,58+left,5,2,c); rect(18,58+right,5,2,c)
        if not back:
            rect(13,11,1,1,rgba('#382F2D')); rect(18,11,1,1,rgba('#382F2D'))
            rect(16,12,1,2,dark); rect(15,15,2,1,dark)
    elif kind in ('hair','crop'):
        rect(12,6,8,2,dark); rect(11,8,10,3,c)
        rect(11,10,2,8 if kind=='hair' else 3,c); rect(19,10,2,8 if kind=='hair' else 3,dark)
        rect(12,7,2,3,light); rect(14,8,3,2,c)
        if back: rect(12,10,8,8 if kind=='hair' else 4,c); rect(18,11,2,7 if kind=='hair' else 3,dark)
    elif kind == 'top':
        rect(11,20,4,3,c); rect(18,20,3,3,c); rect(13,22,7,3,c)
        rect(8,22+left,4,6,c); rect(20,22+right,4,6,c)
        rect(11,24,10,12,c); rect(11,25,1,10,dark); rect(19,26,2,10,dark)
        rect(13,24,1,10,light); rect(12,35,8,1,dark)
    elif kind in ('bottom','shorts'):
        rect(11,35,11,6,c); rect(11,35,11,1,dark)
        length=5 if kind=='shorts' else 18
        rect(11,40,4,length+left,c); rect(18,40,4,length+right,c)
        rect(11,41,1,length-1+left,dark); rect(18,41,1,length-1+right,dark)
        rect(14,42,1,max(1,length-4),light); rect(21,42,1,max(1,length-4),light)
    elif kind == 'dress':
        rect(11,20,4,3,c); rect(18,20,3,3,c); rect(13,22,7,2,c)
        rect(10,23,12,6,c); rect(11,29,10,8,c)
        rect(10,37,12,6,c); rect(9,43,14,6,c); rect(8,49,16,5,c)
        rect(11,29,1,10,dark); rect(13,40,1,12,light); rect(20,43,2,10,dark)
        rect(8,53,16,1,dark)
    elif kind == 'outerwear':
        rect(10,19,5,5,c); rect(18,19,4,5,c)
        rect(7,23+left,4,17,c); rect(21,23+right,4,17,c)
        rect(7,38+left,4,2,dark); rect(21,38+right,4,2,dark)
        rect(10,24,5,23,c); rect(18,24,4,23,c)
        rect(10,24,1,23,dark); rect(21,24,1,23,dark)
        rect(13,25,2,9,light); rect(18,25,1,9,dark)
        rect(11,39,3,1,dark); rect(18,39,3,1,dark)
        if back: rect(14,23,5,24,c); rect(16,24,1,21,dark)
    elif kind == 'hat':
        rect(12,4,8,2,c); rect(11,6,10,3,c); rect(7,9,19,2,c)
        rect(11,8,10,1,dark); rect(7,11,19,1,dark); rect(13,5,2,2,light)
    elif kind == 'shoes':
        rect(11,57+left,4,3,c); rect(18,57+right,4,3,c)
        rect(10 if back else 11,59+left,6,2,c); rect(17 if back else 18,59+right,6,2,c)
        rect(10 if back else 11,61+left,6,1,dark); rect(17 if back else 18,61+right,6,1,dark)
        rect(12,59+left,2,1,light); rect(19,59+right,2,1,light)
    return pixels

def png(path,pixels):
    path.parent.mkdir(parents=True,exist_ok=True)
    h,w=len(pixels),len(pixels[0])
    def chunk(tag,data): return struct.pack('>I',len(data))+tag+data+struct.pack('>I',zlib.crc32(tag+data)&0xffffffff)
    raw=b''.join(b'\x00'+bytes(channel for px in row for channel in px) for row in pixels)
    path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b''))

sources={
    '/assets/avatars/base/body.png':('body','#C49376'),
    '/assets/avatars/base/warm.png':('body','#8F5E46'),
    '/assets/avatars/base/light.png':('body','#E0BCA3'),
    '/assets/avatars/hair/default.png':('hair','#302B29'),
    '/assets/avatars/hair/auburn.png':('hair','#754E3C'),
    '/assets/avatars/hair/crop.png':('crop','#45403A'),
    '/assets/avatars/tops/default.png':('top','#F8F6F0'),
    '/assets/avatars/bottoms/default.png':('shorts','#56616A'),
    '/assets/avatars/shoes/default.png':('shoes','#E5DFD1'),
}
for product in json.loads((ROOT/'src/data/products/products.json').read_text()):
    for variant in product['variants']:
        sources[variant['avatarSprite']]=(product['category'],variant['colorHex'])
for url,(kind,color) in sources.items():
    relative=Path(url.removeprefix('/assets/'))
    png(ASSETS/relative,frame(kind,color,0))
    sheet=[[(0,0,0,0) for _ in range(W*5)] for _ in range(H*2)]
    for row,back in enumerate((False,True)):
        for col in range(5):
            f=frame(kind,color,col,back)
            for y,line in enumerate(f): sheet[row*H+y][col*W:(col+1)*W]=line
    png(ASSETS/'avatars/animations'/relative.relative_to('avatars'),sheet)
manifest=ASSETS/'manifest.json'
records=json.loads(manifest.read_text())
# Preserve photography / other asset entries, replace only generated avatar entries.
records=[entry for entry in records if not entry['path'].startswith('/assets/avatars/')]
for url in sources:
    for path in (url,url.replace('/avatars/','/avatars/animations/',1)):
        records.append(dict(path=path,source='Original code-drawn Phase 06 pixel fashion study',generator='scripts/create-avatar-sprites.py',usage='Replaceable demo sprite; no supplied character reference available'))
manifest.write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
print(f'Generated {len(sources)} aligned layers and {len(sources)} front/back animation atlases.')
