import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { stores } from '../src/data/catalog';
import { Storefront } from '../src/features/storefronts/Storefront';
import { nextCollectionIndex } from '../src/features/storefronts/carousel';

describe('the five street exhibitions', () => {
  it('keeps the selected catalog and one store route accessible alongside the supplied campaigns', () => {
    const layouts = new Set<string>();
    for (const store of stores) {
      const html = renderToStaticMarkup(<MemoryRouter><Storefront store={store} /></MemoryRouter>);
      layouts.add(store.layoutType);
      expect(html).toContain(`data-layout="${store.layoutType}"`);
      expect(html.match(/data-product-id=/g)).toHaveLength(store.featuredProductIds.length);
      for (const id of store.featuredProductIds) expect(html).toContain(`data-product-id="${id}"`);
      expect(html).toContain(`id="${store.id}-title"`);
      if (store.textLogo) {
        expect(html).toContain('class="brand-text-logo">SQUARE CIRCLE');
        expect(html).not.toContain('brand-source-logo');
      } else expect(html).toContain(store.source!.logo.src);
      expect(html).toContain('class="chapter-art-direction"');
      expect(html).not.toContain('>Independent label<');
      if (store.campaignImage) {
        expect(html).toContain(store.campaignImage.src);
        expect(html).toContain(`width="${store.campaignImage.width}" height="${store.campaignImage.height}"`);
      }
      if (store.centeredEntry) {
        expect(html).toContain('class="store-visit-entry"');
        expect(html).not.toContain('class="studio-visit');
        expect(html).not.toContain('Official collection &amp; profile');
      } else {
        expect(html).toContain(store.physicalStoreAddress);
        expect(html).toContain('Official collection &amp; profile');
      }
      expect(html).toContain(`href="/stores/${store.slug}"`);
      expect(html).toContain('class="featured-product-grid"');
      expect(html.match(/>Step inside the store</g)).toHaveLength(1);
      expect(html).not.toContain('Explore the store');
    }
    expect(layouts.size).toBe(stores.length);
  });


  it('keeps CDOU accessible after removing its redundant title, note and fabric image', () => {
    const store = stores.find(store => store.slug === 'cdou')!;
    const html = renderToStaticMarkup(<MemoryRouter><Storefront store={store} /></MemoryRouter>);
    expect(html).toContain(`aria-labelledby="${store.id}-title"`);
    expect(html).toContain(`class="sr-only" id="${store.id}-title"`);
    expect(html).not.toContain('A study in the space between');
    expect(html).not.toContain('designer-note');
    expect(html).not.toContain('oriental-fabric');
    expect(html).not.toContain('From CDOU');
    expect(html).not.toContain('product-provenance');
    expect(html.match(/data-product-id=/g)).toHaveLength(10);
  });

  it('lets collection controls move in both directions without leaving the six-piece range', () => {
    expect(nextCollectionIndex(0, -1, 6)).toBe(0);
    expect(nextCollectionIndex(0, 1, 6)).toBe(1);
    expect(nextCollectionIndex(.6, -1, 6)).toBe(2);
    expect(nextCollectionIndex(.6, 1, 6)).toBe(4);
    expect(nextCollectionIndex(1, 1, 6)).toBe(5);
    expect(nextCollectionIndex(1, -1, 6)).toBe(4);
    expect(nextCollectionIndex(.5, 1, 1)).toBe(0);
  });
});
