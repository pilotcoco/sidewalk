import { describe, expect, it } from 'vitest';
import { products } from '../src/data/catalog';
import { createStore } from '../src/state/store';
import type { StorageAdapter } from '../src/state/store';
import { cartCount, cartTotal, createCartActions, isCartState } from '../src/state/cart/cart';
import type { CartState } from '../src/state/cart/cart';
import { createWishlistActions, isWishlistState } from '../src/state/wishlist/wishlist';
import { initialAvatar, isAvatarState } from '../src/state/avatar/avatar';
import { isStreetBookmark } from '../src/state/browsing/browsing';

function memoryStorage(): StorageAdapter {
  const data = new Map<string, string>();
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => { data.set(key, value); } };
}
const product = products.find(p => p.category === 'top' && p.variants.some(v => v.available) && p.variants.some(v => !v.available))!;
const available = product.variants.find((v) => v.available)!;
const soldOut = product.variants.find((v) => !v.available)!;

describe('foundation cart API', () => {
  it('rejects unavailable, unknown and invalid SKU requests', () => {
    const store = createStore<CartState>({ lines: [] });
    const actions = createCartActions(store);
    expect(actions.add(product.id, soldOut.skuId)).toBe(false);
    expect(actions.add(product.id, 'unknown')).toBe(false);
    expect(actions.add('unknown', available.skuId)).toBe(false);
    expect(actions.add(product.id, available.skuId, 0)).toBe(false);
    expect(actions.add(product.id, available.skuId, 1.5)).toBe(false);
    expect(store.getSnapshot().lines).toHaveLength(0);
  });
  it('merges quantities, calculates totals and removes zero-quantity lines', () => {
    const store = createStore<CartState>({ lines: [] });
    const actions = createCartActions(store);
    actions.add(product.id, available.skuId);
    actions.add(product.id, available.skuId, 2);
    expect(store.getSnapshot().lines).toHaveLength(1);
    expect(cartCount(store.getSnapshot())).toBe(3);
    expect(cartTotal(store.getSnapshot())).toBe(product.price * 3);
    expect(actions.updateQuantity(available.skuId, -1)).toBe(false);
    expect(actions.updateQuantity(available.skuId, 2)).toBe(true);
    expect(cartCount(store.getSnapshot())).toBe(2);
    actions.updateQuantity(available.skuId, 0);
    expect(cartTotal(store.getSnapshot())).toBe(0);
    actions.add(product.id, available.skuId);
    actions.remove(available.skuId);
    expect(store.getSnapshot().lines).toHaveLength(0);
  });
});

describe('persistence boundaries', () => {
  it('restores cart, wishlist and avatar separately after recreating the stores', () => {
    const storage = memoryStorage();
    const options = { key: 'cart', storage, validate: isCartState };
    const cart = createStore<CartState>({ lines: [] }, options);
    createCartActions(cart).add(product.id, available.skuId, 2);
    expect(createStore<CartState>({ lines: [] }, options).getSnapshot()).toEqual(cart.getSnapshot());
    const wishlistOptions = { key: 'wishlist', storage, validate: isWishlistState };
    const wishlist = createStore({ productIds: [] as string[] }, wishlistOptions);
    createWishlistActions(wishlist).toggle(product.id);
    createWishlistActions(wishlist).toggle('unknown');
    expect(createStore({ productIds: [] as string[] }, wishlistOptions).getSnapshot().productIds).toEqual([product.id]);
    const avatarOptions = { key: 'avatar', storage, validate: isAvatarState };
    const avatar = createStore(initialAvatar(), avatarOptions);
    const worn = { productId: product.id, skuId: available.skuId };
    avatar.update((state) => ({ ...state, outfit: { ...state.outfit, top: worn }, addOrder: [worn] }));
    createCartActions(cart).remove(available.skuId);
    expect(createStore(initialAvatar(), avatarOptions).getSnapshot().outfit.top).toEqual(worn);
    expect(cart.getSnapshot().lines).toHaveLength(0);
  });
  it('falls back for malformed JSON, unknown products and invalid state shapes', () => {
    const storage = memoryStorage();
    for (const raw of ['{broken', '{"lines":null}', '{"lines":[{"productId":"missing","skuId":"x","quantity":1,"unitPrice":2}]}']) {
      storage.setItem('cart', raw);
      expect(createStore<CartState>({ lines: [] }, { key: 'cart', storage, validate: isCartState }).getSnapshot().lines).toEqual([]);
    }
    expect(isAvatarState({ outfit: {} })).toBe(false);
    expect(isAvatarState(initialAvatar())).toBe(true);
    expect(isWishlistState({ productIds: ['missing'] })).toBe(false);
    expect(isStreetBookmark({ scrollY: -1, activeStoreId: 'store-01' })).toBe(false);
    expect(isStreetBookmark({ scrollY: 900, activeStoreId: 'store-03' })).toBe(true);
  });
  it('keeps in-memory interactions working when storage throws', () => {
    const storage = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('quota'); } };
    const store = createStore<CartState>({ lines: [] }, { key: 'cart', storage, validate: isCartState });
    expect(() => createCartActions(store).add(product.id, available.skuId)).not.toThrow();
    expect(cartCount(store.getSnapshot())).toBe(1);
  });
  it('unsubscribes listeners and keeps snapshots stable between changes', () => {
    const store = createStore({ count: 0 });
    expect(store.getSnapshot()).toBe(store.getSnapshot());
    let calls = 0;
    const unsubscribe = store.subscribe(() => { calls++; });
    store.update({ count: 1 });
    unsubscribe();
    store.update({ count: 2 });
    expect(calls).toBe(1);
  });
});
