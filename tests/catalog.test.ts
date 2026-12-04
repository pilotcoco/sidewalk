import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { heroHouses, products, productById, stores, storeById } from '../src/data/catalog';
import { avatarAssets } from '../src/data/avatar';
import { ProductCard } from '../src/components/product/ProductCard';
import capture from '../data/brand-capture/products.json';
import selectedCdou from '../data/cdou-capture/products.json';

const localAssetExists = (path: string) => path.startsWith('/assets/') && existsSync(resolve('public', path.slice(1)));

describe('captured brand catalog', () => {
  it('imports four thirty-record collections and the ten selected CDOU records without padding its street grid', () => {
    expect(stores).toHaveLength(5);
    expect(stores.filter(store => store.source)).toHaveLength(5);
    expect(products.filter(product => product.source)).toHaveLength(130);
    expect(products).toHaveLength(130);
    expect(new Set(stores.map((s) => s.id)).size).toBe(5);
    expect(new Set(stores.map((s) => s.slug)).size).toBe(5);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    for (const store of stores) {
      const count = store.slug === 'cdou' ? 10 : 30;
      expect(store.productIds).toHaveLength(count);
      expect(store.featuredProductIds).toHaveLength(Math.min(12, count));
      expect(new Set(store.featuredProductIds).size).toBe(Math.min(12, count));
      expect(store.isDemo).toBe(!store.source);
      for (const id of store.productIds) expect(productById[id]?.storeId).toBe(store.id);
      for (const id of store.featuredProductIds) expect(store.productIds).toContain(id);
    }
  });

  it('has six local house crops and exactly five usable store mappings', () => {
    expect(heroHouses).toHaveLength(6);
    expect(new Set(heroHouses.map((image) => image.src)).size).toBe(6);
    const linked = heroHouses.filter((image) => image.storeId);
    expect(linked).toHaveLength(5);
    expect(new Set(linked.map((image) => image.storeId))).toEqual(new Set(stores.map((store) => store.id)));
    linked.forEach((image) => expect(storeById[image.storeId!]).toBeDefined());
  });

  it('resolves every image, pattern and default sprite to a local file', () => {
    const paths = [
      ...heroHouses.map((i) => i.src),
      ...stores.flatMap((s) => [s.heroImage.src, s.physicalStoreImage.src, ...s.lookbookImages.map((i) => i.src), ...(s.backgroundPattern ? [s.backgroundPattern] : [])]),
      ...products.flatMap((p) => [...p.images.map((i) => i.src), ...p.variants.map((v) => v.avatarSprite)]),
      ...Object.values(avatarAssets),
    ];
    for (const path of paths) expect(localAssetExists(path), path).toBe(true);
  });

  it('assigns unique internal variant identifiers and valid generic transparent pixel layers', () => {
    const skuIds = products.flatMap((p) => p.variants.map((v) => v.skuId));
    expect(new Set(skuIds).size).toBe(skuIds.length);
    for (const product of products) {
      expect(product.avatarSlot).toBe(product.category === 'accessory' ? null : product.category === 'hat' ? 'headwear' : product.category);
      expect(product.variants.length).toBeGreaterThan(0);
      const sprite = readFileSync(resolve('public', product.variants[0].avatarSprite.slice(1)));
      expect(sprite.subarray(1, 4).toString()).toBe('PNG');
      expect(sprite.readUInt32BE(16)).toBe(32);
      expect(sprite.readUInt32BE(20)).toBe(64);
      expect(sprite[25]).toBe(6); // RGBA, preserving transparency for layered rendering.
    }
  });

  it('preserves every source title, price, currency, image and captured availability without manufacturing merchant SKUs', () => {
    for (const record of capture.filter(record => record.brandId !== 'cdou')) {
      const product = productById[record.id];
      expect(product.name).toBe(record.title);
      expect(product.price).toBe(record.price);
      expect(product.currency).toBe(record.currency);
      expect(product.images.map(image => image.src)).toEqual(record.images.map(image => image.localPath));
      if (record.sku) {
        expect(product.purchaseMode).toBe('captured');
        expect(product.variants).toHaveLength(record.sku.length);
        record.sku.forEach((raw, index) => {
          const variant = product.variants[index];
          expect(variant.sourceSku).toBe(raw.sku);
          expect(variant.available).toBe('available' in raw ? raw.available : raw.selectable);
          expect(variant.price).toBe(Number(raw.price));
        });
      } else {
        expect(product.purchaseMode).toBe('preview');
        expect(product.source?.recordType).toBe('editorial_product_concept');
        expect(product.variants).toHaveLength(1);
        expect(product.variants[0].isPreview).toBe(true);
        expect(product.variants[0].size).toBe('Preview only');
      }
    }
  });

  it('uses the selected CDOU order, every square capture image and exactly the A4/A7 observed specifications', () => {
    const store = stores.find(store => store.slug === 'cdou')!;
    expect(store.productIds).toEqual(selectedCdou.map(record => record.id));
    expect(store.featuredProductIds).toEqual(store.productIds);
    expect(products.filter(p => p.storeId === store.id).map(p => p.id)).toEqual(store.productIds);
    for (const [index, record] of selectedCdou.entries()) {
      const product = productById[record.id];
      expect(product.name).toBe(record.title);
      expect(product.price).toBe(record.price);
      expect(product.images.map(image => image.src)).toEqual(record.images.map(image => image.localPath.replace('assets/', '/assets/brands/cdou-selected/')));
      for (const image of product.images) expect(image.width).toBe(image.height);
      expect(product.isDemo).toBe(record.isGenerated);
      if (index === 0 || index === 9) {
        const specs = record.sku!;
        expect(product.purchaseMode).toBe('captured');
        expect(product.variants).toHaveLength(12);
        product.variants.forEach((variant, i) => {
          expect(variant.color).toBe(specs[i].options['颜色分类']);
          expect(variant.size).toBe(specs[i].options['尺码']);
          expect(variant.price).toBe(590);
          expect(variant.sourceSku).toBeNull();
          expect(variant.sourceVariantId).toBeNull();
          expect(variant.available).toBe(specs[i].selectable);
        });
      } else {
        expect(product.purchaseMode).toBe('preview');
        expect(product.variants).toHaveLength(1);
        expect(product.variants[0].isPreview).toBe(true);
      }
    }
  });

  it('renders a replacement product image using data changes alone', () => {
    const replacement = { ...products[0], images: [{ src: '/assets/replacement.webp', alt: 'Replacement photo', width: 1200, height: 1500 }] };
    const markup = renderToStaticMarkup(createElement(MemoryRouter, {}, createElement(ProductCard, { product: replacement })));
    expect(markup).toContain('src="/assets/replacement.webp"');
    expect(markup).toContain('alt="Replacement photo"');
    expect(markup).not.toContain(products[0].images[0].src);
  });
});
