import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { products, findVariant, productById } from '../src/data/catalog';
import { createStore } from '../src/state/store';
import { cartTotal, cartTotals, createCartActions, isCartState } from '../src/state/cart/cart';
import type { CartState } from '../src/state/cart/cart';
import { initialAvatar, isAvatarState, migrateAvatarState } from '../src/state/avatar/avatar';
import { isWishlistState } from '../src/state/wishlist/wishlist';
import { reconcileOutfit } from '../src/state/avatar/outfit';
import legacyCdou from '../src/data/legacy/cdou-before-selected.json';
import type { Product } from '../src/types/catalog';
import { createTryOnActions, isTryOnHistory } from '../src/state/avatar/tryOn';
import type { TryOnHistory } from '../src/state/avatar/tryOn';
import { createAvatarActions } from '../src/state/avatar/avatar';
import { ProductCard } from '../src/components/product/ProductCard';
import { ProductDetail } from '../src/features/store-detail/ProductDetail';
import { formatProductPrice } from '../src/utils/format';

describe('captured commerce boundaries', () => {
  it('migrates a corrected CDOU trouser slot without clearing unrelated saved clothes or rewriting storage on read', () => {
    const corrected = legacyCdou.find(p => p.id === 'cdou-67d94246000000001e002766')!;
    const item = { productId: corrected.id, skuId: corrected.variants[0].skuId };
    const shoes = products.find(p => p.avatarSlot === 'shoes')!;
    const shoe = { productId: shoes.id, skuId: shoes.variants[0].skuId };
    const saved = initialAvatar();
    saved.outfit.top = item;
    saved.previousSeparates.top = item;
    saved.outfit.shoes = shoe;
    saved.addOrder = [item, shoe];
    expect(isAvatarState(saved)).toBe(false);
    const raw = JSON.stringify(saved);
    let writes = 0;
    const restored = createStore(initialAvatar(), { key: 'saved', storage: { getItem: () => raw, setItem: () => { writes++; } }, validate: isAvatarState, migrate: migrateAvatarState }).getSnapshot();
    expect(isAvatarState(restored)).toBe(true);
    expect(restored.outfit.bottom).toEqual(item);
    expect(restored.outfit.top).toBeNull();
    expect(restored.outfit.shoes).toEqual(shoe);
    expect(restored.addOrder).toEqual(saved.addOrder);
    expect(writes).toBe(0);
    expect(saved.outfit.top).toEqual(item);
  });
  it('keeps saved legacy CDOU records readable without reintroducing them to the active catalog or allowing new purchases', () => {
    const old = (legacyCdou as Product[]).find(p => p.purchaseMode === 'captured')!;
    const variant = old.variants[0];
    const item = { productId: old.id, skuId: variant.skuId };
    expect(products.some(p => p.id === old.id)).toBe(false);
    expect(productById[old.id].archived).toBe(true);
    expect(findVariant(old.id, variant.skuId)?.available).toBe(false);
    const cart = createStore<CartState>({ lines: [{ ...item, quantity: 1, unitPrice: variant.price! }] });
    expect(isCartState(cart.getSnapshot())).toBe(true);
    expect(createCartActions(cart).add(old.id, variant.skuId)).toBe(false);
    expect(isWishlistState({ productIds: [old.id, products[0].id] })).toBe(true);
    expect(isTryOnHistory({ productIds: [old.id] })).toBe(true);
    const saved = initialAvatar();
    saved.outfit.bottom = item;
    saved.previousSeparates.bottom = item;
    saved.addOrder = [item];
    expect(isAvatarState(saved)).toBe(true);
    expect(reconcileOutfit(saved, new Set([item.skuId])).outfit.bottom).toEqual(item);
    const history = createStore<TryOnHistory>({ productIds: [] });
    expect(createTryOnActions(createStore(initialAvatar()), history).tryOn(old.id, variant.skuId)).toBe(false);
    const oldA7Preview = legacyCdou.find(p => p.id === 'cdou-677b5fc1000000001a01ef2c')!;
    expect(findVariant(oldA7Preview.id, oldA7Preview.variants[0].skuId)?.isPreview).toBe(true);
    expect(findVariant(oldA7Preview.id, oldA7Preview.variants[0].skuId)?.available).toBe(false);
  });
  it('charges and persists the selected merchant variant price rather than the collection minimum', () => {
    const product = products.find(product => product.name.includes('Zebra Bikini Set'))!;
    const variant = product.variants.find(variant => variant.color === 'Bikini Set' && variant.available)!;
    expect(product.price).toBe(27);
    expect(variant.price).toBe(139);
    expect(formatProductPrice(product)).toBe('From $27');
    expect(formatProductPrice(product, variant)).toBe('$139');
    const cart = createStore<CartState>({ lines: [] });
    expect(createCartActions(cart).add(product.id, variant.skuId, 2)).toBe(true);
    expect(cartTotal(cart.getSnapshot())).toBe(278);
    expect(isCartState(cart.getSnapshot())).toBe(true);
    expect(isCartState({ lines: [{ ...cart.getSnapshot().lines[0], unitPrice: 27 }] })).toBe(false);
  });

  it('keeps USD and CNY separate and never presents their sum as a single currency', () => {
    const cart = createStore<CartState>({ lines: [] });
    const actions = createCartActions(cart);
    const usd = products.find(p => p.currency === 'USD' && p.variants.some(v => v.available))!;
    const cny = products.find(p => p.currency === 'CNY' && p.purchaseMode === 'captured')!;
    expect(cny.price).toBe(590);
    for (const product of [usd, cny]) actions.add(product.id, product.variants.find(v => v.available)!.skuId);
    expect(cartTotals(cart.getSnapshot())).toEqual({ USD: usd.variants.find(v => v.available)!.price, CNY: 590 });
    expect(() => cartTotal(cart.getSnapshot())).toThrow('Mixed currencies');
    expect(isCartState(cart.getSnapshot())).toBe(true);
  });

  it('lets an editorial concept preview an outfit without inventing purchasable specifications', () => {
    const product = products.find(p => p.purchaseMode === 'preview' && p.avatarSlot)!;
    const variant = product.variants[0];
    const cart = createStore<CartState>({ lines: [] });
    const avatar = createStore(initialAvatar());
    expect(createCartActions(cart).add(product.id, variant.skuId)).toBe(false);
    expect(createTryOnActions(avatar).tryOn(product.id, variant.skuId)).toBe(true);
    expect(avatar.getSnapshot().outfit[product.avatarSlot!]?.productId).toBe(product.id);
    expect(cart.getSnapshot().lines).toEqual([]);
    const card = renderToStaticMarkup(<MemoryRouter><ProductCard product={product} /></MemoryRouter>);
    const detail = renderToStaticMarkup(<ProductDetail product={product} onClose={() => {}} />);
    expect(card).not.toContain('Editorial preview · demo price');
    expect(card).toContain('Specifications not captured — preview only');
    expect(card).not.toContain('class="size-options"');
    expect(detail).not.toContain('class="detail-add"');
    expect(detail).toContain('View brand source');
  });

  it('does not equip a neck accessory as a shirt or hat', () => {
    const product = products.find(p => p.category === 'accessory' && p.purchaseMode === 'captured')!;
    const avatar = createStore(initialAvatar());
    const before = avatar.getSnapshot();
    expect(createTryOnActions(avatar).tryOn(product.id, product.variants.find(v => v.available)!.skuId)).toBe(false);
    expect(avatar.getSnapshot()).toBe(before);
  });

  it('keeps independent heart records through another try-on, reset and reload, while repeat clicks still emit feedback', () => {
    const data = new Map<string, string>();
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
    const options = { key: 'tried-on', storage, validate: isTryOnHistory };
    const history = createStore<TryOnHistory>({ productIds: [] }, options);
    const avatar = createStore(initialAvatar());
    const actions = createTryOnActions(avatar, history);
    const pieces = products.filter(p => p.avatarSlot === 'bottom' && p.variants.some(v => v.available)).slice(0, 2);
    let feedback = 0;
    actions.subscribe(() => feedback++);
    for (const product of [...pieces, pieces[0]]) actions.tryOn(product.id, product.variants.find(v => v.available)!.skuId);
    expect(feedback).toBe(3);
    expect(history.getSnapshot().productIds).toEqual(pieces.map(p => p.id));
    createAvatarActions(avatar).reset();
    expect(history.getSnapshot().productIds).toEqual(pieces.map(p => p.id));
    expect(createStore<TryOnHistory>({ productIds: [] }, options).getSnapshot()).toEqual(history.getSnapshot());
    expect(isTryOnHistory({ productIds: ['missing'] })).toBe(false);
  });
});
