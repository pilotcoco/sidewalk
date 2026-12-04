import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { stores, productById } from '../src/data/catalog';
import { StoreProductGrid } from '../src/features/store-detail/StoreProductGrid';
import { ProductCard } from '../src/components/product/ProductCard';
import { detailId, detailInsertionIndex, productDetailPath, productFromHash } from '../src/features/store-detail/productNavigation';

const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;');

describe('store detail navigation', () => {
  it('resolves canonical and legacy deep links only within their own label', () => {
    for (const store of stores) {
      for (const id of store.productIds) {
        expect(productFromHash(store, `#${detailId(id)}`)).toBe(id);
        expect(productFromHash(store, `#${id}`)).toBe(id);
        expect(productDetailPath(productById[id])).toBe(`/stores/${store.slug}#${id}-detail`);
      }
      expect(productFromHash(store, '')).toBeNull();
      expect(productFromHash(store, '#missing')).toBeNull();
      expect(productFromHash(store, '#%E0%A4%A')).toBeNull();
      const other = stores.find(candidate => candidate.id !== store.id)!;
      expect(productFromHash(store, `#${detailId(other.productIds[0])}`)).toBeNull();
    }
  });

  it('puts the panel after the full selected row, including an incomplete final row', () => {
    const ids = Array.from({ length: 10 }, (_, index) => `piece-${index}`);
    expect(detailInsertionIndex(ids, 'piece-0')).toBe(3);
    expect(detailInsertionIndex(ids, 'piece-3')).toBe(3);
    expect(detailInsertionIndex(ids, 'piece-4')).toBe(7);
    expect(detailInsertionIndex(ids, 'piece-7')).toBe(7);
    expect(detailInsertionIndex(ids, 'piece-8')).toBe(9);
    expect(detailInsertionIndex(ids, 'piece-9')).toBe(9);
    expect(detailInsertionIndex(ids, 'missing')).toBe(-1);
    expect(detailInsertionIndex(ids, null)).toBe(-1);
  });
});

describe('the inline collection', () => {
  it('has exactly one panel after the correct row for every piece in all six stores', () => {
    for (const store of stores) {
      for (const id of store.productIds) {
        const html = renderToStaticMarkup(<MemoryRouter><StoreProductGrid store={store} expandedProductId={id} onToggle={() => {}} onClose={() => {}} /></MemoryRouter>);
        expect(html.match(/data-product-id=/g)).toHaveLength(store.productIds.length);
        expect(html.match(/data-expanded-product=/g)).toHaveLength(1);
        const panel = html.indexOf(`data-expanded-product="${id}"`);
        const end = detailInsertionIndex(store.productIds, id);
        expect(panel).toBeGreaterThan(html.indexOf(`data-product-id="${store.productIds[end]}"`));
        if (end < store.productIds.length - 1) expect(panel).toBeLessThan(html.indexOf(`data-product-id="${store.productIds[end + 1]}"`));
        expect(html).toContain('Materials &amp; care');
        expect(html).toContain('Size guide');
        expect(html).toContain('Close details');
        expect(html).toContain(escapeHtml(productById[id].description));
        expect(html).toContain(escapeHtml(productById[id].material));
      }
    }
  });

  it('can insert panels after the actual row for an explicitly supplied alternative column count', () => {
    const store = stores[0];
    for (const id of store.productIds) {
      const html = renderToStaticMarkup(<MemoryRouter><StoreProductGrid store={store} columns={2} expandedProductId={id} onToggle={() => {}} onClose={() => {}} /></MemoryRouter>);
      const end = detailInsertionIndex(store.productIds, id, 2);
      const panel = html.indexOf(`data-expanded-product="${id}"`);
      expect(html).toContain('data-columns="2"');
      expect(panel).toBeGreaterThan(html.indexOf(`data-product-id="${store.productIds[end]}"`));
      if (end < store.productIds.length - 1) expect(panel).toBeLessThan(html.indexOf(`data-product-id="${store.productIds[end + 1]}"`));
      expect(html.match(/data-expanded-product=/g)).toHaveLength(1);
    }
  });

  it('keeps the complete grid when closed and rejects a foreign selection', () => {
    for (const selected of [null, stores[1].productIds[0]]) {
      const html = renderToStaticMarkup(<MemoryRouter><StoreProductGrid store={stores[0]} expandedProductId={selected} onToggle={() => {}} onClose={() => {}} /></MemoryRouter>);
      expect(html.match(/data-product-id=/g)).toHaveLength(stores[0].productIds.length);
      expect(html).not.toContain('data-expanded-product=');
    }
  });

  it('links only the street image and name, keeping try-on, plus and SKU actions outside those links', () => {
    const product = productById[stores[0].productIds[0]];
    const html = renderToStaticMarkup(<MemoryRouter><ProductCard product={product} /></MemoryRouter>);
    expect(html.match(new RegExp(`href="${productDetailPath(product)}"`, 'g'))).toHaveLength(2);
    expect(html.indexOf('class="product-add"')).toBeGreaterThan(html.indexOf('</a>'));
    expect(html.indexOf('class="product-try-on"')).toBeGreaterThan(html.indexOf('</a>'));
    expect(html.indexOf('class="quick-add"')).toBeGreaterThan(html.indexOf('</a>'));
    expect(html).not.toContain('<a class="product-card');
  });
});
