import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { categories, categoryProducts } from '../src/data/categories';
import { products } from '../src/data/catalog';
import { Header } from '../src/components/layout/Header';
import { CategoryPage } from '../src/pages/CategoryPage';
import { productFromHash, detailId } from '../src/features/store-detail/productNavigation';

describe('cross-label category collections', () => {
  it('partitions the entire catalog without dropping accessories or duplicating products', () => {
    const ids = categories.flatMap(category => categoryProducts(category.id, products).map(product => product.id));
    expect(new Set(ids).size).toBe(products.length);
    expect(ids).toHaveLength(products.length);
    expect(categoryProducts('missing', products)).toEqual([]);
  });

  it('links straight to category routes without a second brand expansion', () => {
    const html = renderToStaticMarkup(<MemoryRouter><Header /></MemoryRouter>);
    for (const category of categories) expect(html).toContain(`href="/categories/${category.id}"`);
    expect(html).not.toContain('name="shopping-category"');
  });

  it.each(['tops', 'bottoms'])('renders every matching item across brands with its companion on %s', category => {
    const matches = categoryProducts(category, products);
    expect(new Set(matches.map(product => product.storeId)).size).toBeGreaterThan(2);
    const html = renderToStaticMarkup(<MemoryRouter initialEntries={[`/categories/${category}`]}><Routes><Route path="/categories/:category" element={<CategoryPage />} /></Routes></MemoryRouter>);
    expect(html.match(/data-product-id=/g)).toHaveLength(matches.length);
    expect(html.match(/data-show-brand="true"/g)).toHaveLength(matches.length);
    expect(html).toContain('data-testid="avatar-rail"');
    expect(html).not.toContain('data-presence-block=');
    const foreign = products.find(product => !matches.includes(product))!;
    expect(productFromHash({ productIds: matches.map(product => product.id) }, `#${detailId(foreign.id)}`)).toBeNull();
  });
});
