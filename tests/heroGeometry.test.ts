import { describe, expect, it } from 'vitest';
import { heroHouses, stores } from '../src/data/catalog';
import { housePlacement } from '../src/animations/heroGeometry';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Hero } from '../src/features/hero/Hero';

describe('house street navigation', () => {
  it.each([795, 1280, 1920])('lands each linked house beside the matching text at %ipx', width => {
    heroHouses.filter(house => house.storeId).forEach((house, index) => {
      const bounds = { x: 30 + index * width * .15, y: 360, width: width * .14, height: width * .14 * house.height / house.width };
      const target = { x: 2, y: 220 + index * 25, height: 16 };
      const to = housePlacement(bounds, target);
      expect(bounds.x + to.x).toBeCloseTo(target.x);
      expect(bounds.x + to.x + bounds.width * to.scale).toBeLessThan(width * .07);
      expect(bounds.y + to.y + bounds.height * to.scale / 2).toBeCloseTo(target.y + target.height / 2);
      expect(bounds.height * to.scale).toBeLessThanOrEqual(28.001);
    });
  });
  it('shares one order while preserving stable brand identities and decorative café', () => {
    expect(stores.map(store => store.slug)).toEqual(['roaringwild', 'rarely-alike', 'medium-well', 'cdou', 'square-circle']);
    expect(stores.map(store => store.id)).toEqual(['store-01', 'store-02', 'store-05', 'store-03', 'store-04']);
    expect(heroHouses.map(house => house.storeId)).toEqual([...stores.map(store => store.id), null]);
    expect(heroHouses.map(house => house.id)).toEqual(['butcher', 'stationery', 'boutique', 'gift', 'bookstore', 'cafe']);
    expect(stores.find(store => store.slug === 'cdou')?.productIds).toHaveLength(10);
  });
  it('renders five named keyboard entrances and six uncropped transparent house assets', () => {
    const html = renderToStaticMarkup(createElement(Hero));
    expect(html.match(/class="house-front" href=/g)).toHaveLength(5);
    expect(html.match(/data-hero-house=/g)).toHaveLength(6);
    for (const store of stores) expect(html).toContain(`href="#${store.id}" aria-label="${store.name}"`);
    expect(html).toContain('data-hero-house="cafe" aria-hidden="true"');
    expect(html).not.toContain('hero-tile');
    expect(html).not.toContain('hero-collage');
  });
});
