import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inflateSync } from 'node:zlib';
import { renderToStaticMarkup } from 'react-dom/server';
import { products, stores } from '../src/data/catalog';
import { initialAvatar } from '../src/state/avatar/avatar';
import { wearItem } from '../src/state/avatar/outfit';
import { avatarLayers, animationAtlas, outfitDescription } from '../src/features/avatar/layers';
import { limitWalkAtFooter, walkOffsetForProgress, scrollDirection } from '../src/features/avatar/motion';
import { mockPresenceProvider } from '../src/features/presence/provider';
import { AvatarArea } from '../src/components/avatar/AvatarArea';
import { PixelAvatar } from '../src/components/avatar/PixelAvatar';
import { FooterCrowd } from '../src/components/avatar/FooterCrowd';
import footerVisitors from '../src/data/footerVisitors.json';

function pixels(path: string) {
  const png = readFileSync(resolve('public',path.slice(1)));
  const width = png.readUInt32BE(16), height = png.readUInt32BE(20);
  const parts: Buffer[] = [];
  for (let start = 8; start < png.length;) {
    const length = png.readUInt32BE(start);
    if (png.toString('ascii',start+4,start+8) === 'IDAT') parts.push(png.subarray(start+8,start+8+length));
    start += length+12;
  }
  return { width, height, bytes: inflateSync(Buffer.concat(parts)) };
}
const item = (category: string, storeId = 'store-01') => {
  const candidates = products.filter(product => product.category === category && product.purchaseMode !== 'preview' && product.variants.some(v => v.available));
  const product = candidates.find(product => product.storeId === storeId) ?? candidates[0]!;
  return { productId: product.id, skuId: product.variants.find(variant => variant.available)!.skuId };
};

describe('layered pixel wardrobe', () => {
  it('renders the default white T, shorts and sneakers without headwear', () => {
    const layers = avatarLayers(initialAvatar());
    expect(layers.map(layer => layer.slot)).toEqual(['body','bottom','top','shoes','hair']);
    expect(outfitDescription(layers)).toBe('Charcoal shorts, White T-shirt, Basic sneakers');
    const html = renderToStaticMarkup(<PixelAvatar layers={layers} label="Your avatar" />);
    expect(html).toContain('role="img"');
    expect(html.match(/class="pixel-layer"/g)).toHaveLength(5);
    expect(html).toContain('/assets/avatars/animations/tops/default.png');
  });
  it('renders actual SKU colors in painter order and restores separates after a dress', () => {
    let state = [item('top'),item('bottom','store-03'),item('outerwear','store-02'),item('hat','store-06'),item('shoes','store-04')].reduce(wearItem,initialAvatar());
    state = wearItem(state,item('dress','store-05'));
    let layers = avatarLayers(state);
    expect(layers.map(layer => layer.slot)).toEqual(['body','dress','outerwear','shoes','hair','headwear']);
    expect(layers.find(layer => layer.slot === 'dress')?.productId).toBe(item('dress','store-05').productId);
    state = wearItem(state,item('top','store-02'));
    layers = avatarLayers(state);
    expect(layers.map(layer => layer.slot)).not.toContain('dress');
    expect(layers.find(layer => layer.slot === 'top')?.productId).toBe(item('top','store-02').productId);
    expect(layers.find(layer => layer.slot === 'bottom')?.productId).toBe(item('bottom','store-03').productId);
  });
  it('resolves every variant to an aligned transparent front/back animation atlas', () => {
    const paths = new Set([...avatarLayers(initialAvatar()).map(layer=>layer.src),...products.flatMap(product=>product.variants.map(variant=>variant.avatarSprite))]);
    for (const path of paths) {
      const sheet = pixels(animationAtlas(path));
      expect([sheet.width,sheet.height]).toEqual([160,128]);
      const stride=sheet.width*4+1;
      expect(sheet.bytes.length).toBe(stride*sheet.height);
      expect(sheet.bytes[0]).toBe(0); // None-filter RGBA; original nearest-neighbor pixel layers.
      expect(sheet.bytes[4]).toBe(0); // Transparent outer corner.
      // Each row / frame stays inside the same 32×64 cell.
      for(let row=0;row<128;row++) expect(sheet.bytes[row*stride]).toBe(0);
    }
    const body=pixels(animationAtlas('/assets/avatars/base/body.png'));
    const stride=body.width*4+1;
    const cell=(column:number,row:number)=>Buffer.concat(Array.from({length:64},(_,y)=>body.bytes.subarray((y+row*64)*stride+1+column*128,(y+row*64)*stride+1+(column+1)*128)));
    expect(cell(0,0).equals(cell(1,0))).toBe(false);
    expect(cell(0,0).equals(cell(0,1))).toBe(false);
  });
});

describe('scroll and simulated presence boundaries', () => {
  it('gives the footer eight distinct illustrated outfits without borrowing the user wardrobe', () => {
    const html = renderToStaticMarkup(<FooterCrowd />);
    expect(html.match(/data-footer-visitor=/g)).toHaveLength(8);
    expect(html.match(/role="img"/g)).toHaveLength(8);
    expect(new Set(footerVisitors.map(visitor => JSON.stringify(visitor.layers))).size).toBe(8);
    for (const visitor of footerVisitors) {
      const slots = visitor.layers.map(layer => layer.slot);
      expect(slots[0]).toBe('body');
      expect(slots.includes('dress') && slots.includes('top')).toBe(false);
      for (const layer of visitor.layers) expect(pixels(animationAtlas(layer.src)).height).toBe(128);
    }
    expect(html).not.toContain('avatar-reset');
    expect(html).not.toContain('data-product-id');
  });
  it('derives direction and moves through the available lane with page progress', () => {
    expect(scrollDirection(100,110)).toBe('down');
    expect(scrollDirection(100,90)).toBe('up');
    expect(scrollDirection(100,100.2)).toBeNull();
    expect(walkOffsetForProgress(1000,1000,11000,500)).toBe(0);
    expect(walkOffsetForProgress(6000,1000,11000,500)).toBe(250);
    expect(walkOffsetForProgress(20000,1000,11000,500)).toBe(500);
    expect(walkOffsetForProgress(0,1000,11000,500)).toBe(0);
    expect(walkOffsetForProgress(100,100,100,500)).toBe(0);
    expect(walkOffsetForProgress(1000,0,11000,0)).toBe(0);
  });
  it('stops at the footer designers without drifting below them or affecting other pages', () => {
    expect(limitWalkAtFooter(180, 450, 900)).toBe(180);
    expect(limitWalkAtFooter(180, 450, 560)).toBe(110);
    expect(limitWalkAtFooter(180, 450, 400)).toBe(-50);
    expect(limitWalkAtFooter(180, 450, Infinity)).toBe(180);
    // Reversing out of the footer restores the ordinary lane position.
    expect(limitWalkAtFooter(170, 450, 800)).toBe(170);
  });
  it('renders independent store-bound groups while retaining one persistent user', () => {
    const html = renderToStaticMarkup(<AvatarArea street />);
    expect(html.match(/class="avatar-self"/g)).toHaveLength(1);
    expect(html.match(/data-presence-block=/g)).toHaveLength(stores.length);
    expect(html.match(/data-visitor=/g)).toHaveLength(stores.length * 3);
    for (const store of stores) expect(html).toContain(`data-presence-block="${store.id}"`);
  });

  it('provides stable distinct store snapshots with valid, isolated visitor wardrobes', () => {
    const counts = new Set<number>();
    const users = new Set<string>();
    for(const store of stores) {
      const snapshot=mockPresenceProvider.forStore(store.id)!;
      expect(snapshot).toBe(mockPresenceProvider.forStore(store.id));
      expect(snapshot.source).toBe('simulated');
      expect(snapshot.storeId).toBe(store.id);
      expect(snapshot.visitors).toHaveLength(3);
      expect(snapshot.onlineCount).toBeGreaterThanOrEqual(snapshot.visitors.length);
      counts.add(snapshot.onlineCount);
      for(const visitor of snapshot.visitors) {
        expect(users.has(visitor.id)).toBe(false); users.add(visitor.id);
        const layers=avatarLayers(visitor.outfit,visitor.appearance);
        expect(layers.some(layer=>layer.productId)).toBe(true);
        expect(layers.some(layer=>layer.slot==='dress') && layers.some(layer=>layer.slot==='top'||layer.slot==='bottom')).toBe(false);
        for(const layer of layers) expect(pixels(animationAtlas(layer.src)).height).toBe(128);
      }
    }
    expect(counts.size).toBe(stores.length);
    expect(users.size).toBe(stores.length * 3);
    expect(mockPresenceProvider.forStore('unknown')).toBeNull();
  });
});
