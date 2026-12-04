import { describe, expect, it } from 'vitest';
import { products, stores, getStoreProducts } from '../src/data/catalog';
import demo from '../data/demo-catalog-before-capture.json';
import type { Product } from '../src/types/catalog';
import { createStore } from '../src/state/store';
import { createAvatarActions, initialAvatar, isAvatarState } from '../src/state/avatar/avatar';
import { cartCount, cartTotal, isCartState } from '../src/state/cart/cart';
import type { CartState } from '../src/state/cart/cart';
import { createCommerceActions } from '../src/state/commerce/commerce';
import { createTryOnActions } from '../src/state/avatar/tryOn';
import { changeColor, changeSize, selectedVariant, sizeAvailable } from '../src/features/commerce/selection';

const variant = (product: Product) => product.variants.find(item => item.available)!;
const piece = (category: Product['category'], storeId = 'store-01') => {
  const candidates = products.filter(product => product.category === category && product.purchaseMode !== 'preview' && product.variants.some(v => v.available));
  return candidates.find(product => product.storeId === storeId) ?? candidates[0]!;
};
const worn = (product: Product) => ({ productId: product.id, skuId: variant(product).skuId });
function setup() {
  const cart = createStore<CartState>({ lines: [] });
  const avatar = createStore(initialAvatar());
  const actions = createCommerceActions(cart, avatar);
  const add = (product: Product) => actions.add(product.id, variant(product).skuId);
  return { cart, avatar, actions, add };
}

describe('explicit SKU selection', () => {
  const product = demo.products[0] as Product;
  it('never resolves incomplete, sold-out or nonexistent combinations', () => {
    expect(selectedVariant(product, { color: '', size: 'S' })).toBeUndefined();
    expect(selectedVariant(product, { color: 'Ink', size: '' })).toBeUndefined();
    expect(selectedVariant(product, { color: 'Silver', size: 'L' })).toBeUndefined();
    expect(selectedVariant(product, { color: 'Unknown', size: 'S' })).toBeUndefined();
    expect(selectedVariant(product, { color: 'Ink', size: 'S' })?.skuId).toBe(variant(product).skuId);
  });
  it('clears a size when a new color makes it unavailable and preserves valid selections', () => {
    expect(changeColor(product, { color: 'Ink', size: 'L' }, 'Silver')).toEqual({ color: 'Silver', size: '' });
    expect(changeColor(product, { color: 'Ink', size: 'S' }, 'Silver')).toEqual({ color: 'Silver', size: 'S' });
    expect(sizeAvailable(product, '', 'L')).toBe(true);
    expect(sizeAvailable(product, 'Silver', 'L')).toBe(false);
    const hat = demo.products.find(product => product.id === 'store-01-product-005') as Product;
    expect(hat.variants.filter(item => item.color === 'Silver').every(item => !item.available)).toBe(true);
    expect(selectedVariant(hat, { color: 'Silver', size: 'One size' })).toBeUndefined();
  });
  it('lets sizes be selected before color without inventing a purchasable SKU', () => {
    const sizeFirst = changeSize(product, { color: '', size: '' }, 'M');
    expect(sizeFirst).toEqual({ color: '', size: 'M' });
    expect(selectedVariant(product, sizeFirst)).toBeUndefined();
    const complete = changeColor(product, sizeFirst, 'Silver');
    expect(complete).toEqual({ color: 'Silver', size: 'M' });
    expect(selectedVariant(product, complete)?.available).toBe(true);
    expect(changeSize(product, complete, 'L')).toEqual(complete);
    expect(changeSize(product, sizeFirst, 'Unknown')).toEqual(sizeFirst);
    const hat = demo.products.find(product => product.id === 'store-01-product-005') as Product;
    expect(changeColor(hat, { color: '', size: '' }, 'Silver')).toEqual({ color: '', size: '' });
  });
});

describe('shared commerce actions', () => {
  it('uses the same successful purchase path for all six storefront catalogs', () => {
    const { cart, avatar, actions } = setup();
    const observed: string[] = [];
    const unsubscribe = actions.subscribeToAdds(event => {
      expect(cart.getSnapshot().lines.some(line => line.skuId === event.skuId)).toBe(true);
      const product = products.find(p => p.id === event.productId)!;
      if (product.avatarSlot) expect(avatar.getSnapshot().outfit[product.avatarSlot]?.skuId).toBe(event.skuId);
      observed.push(event.productId);
    });
    for (const store of stores) {
      const product = getStoreProducts(store).find(product => product.purchaseMode !== 'preview' && product.variants.some(v => v.available));
      if (!product) continue;
      expect(actions.add(product.id, variant(product).skuId)).toBe(true);
    }
    expect(observed).toHaveLength(stores.filter(store => getStoreProducts(store).some(product => product.purchaseMode !== 'preview')).length);
    expect(cartCount(cart.getSnapshot())).toBe(observed.length);
    expect(isAvatarState(avatar.getSnapshot())).toBe(true);
    unsubscribe();
    actions.add(products[0].id, variant(products[0]).skuId);
    expect(observed).toHaveLength(stores.filter(store => getStoreProducts(store).some(product => product.purchaseMode !== 'preview')).length);
  });
  it('rejects invalid requests without altering cart, outfit or publishing a purchase', () => {
    const { cart, avatar, actions } = setup();
    const before = avatar.getSnapshot();
    let events = 0;
    actions.subscribeToAdds(() => events++);
    const product = products.find(p => p.variants.some(v => !v.available))!;
    expect(actions.add(product.id, product.variants.find(item => !item.available)!.skuId)).toBe(false);
    expect(actions.add(product.id, variant(products[1]).skuId)).toBe(false);
    expect(actions.add('unknown', 'unknown')).toBe(false);
    expect(actions.add(product.id, variant(product).skuId, 1.5)).toBe(false);
    expect(actions.add(product.id, variant(product).skuId, Number.MAX_SAFE_INTEGER + 1)).toBe(false);
    expect(cart.getSnapshot().lines).toEqual([]);
    expect(avatar.getSnapshot()).toBe(before);
    expect(events).toBe(0);
  });
  it('merges identical SKUs and edits quantities without re-equipping another item', () => {
    const { cart, avatar, actions, add } = setup();
    const first = piece('top');
    const second = piece('top', 'store-02');
    add(first); add(first); add(second);
    expect(cartCount(cart.getSnapshot())).toBe(3);
    expect(cartTotal(cart.getSnapshot())).toBe(first.price * 2 + second.price);
    actions.updateQuantity(variant(first).skuId, 4);
    expect(cartTotal(cart.getSnapshot())).toBe(first.price * 4 + second.price);
    expect(avatar.getSnapshot().outfit.top).toEqual(worn(second));
    expect(actions.updateQuantity('unknown', 2)).toBe(false);
    expect(actions.updateQuantity(variant(first).skuId, -1)).toBe(false);
    actions.remove(variant(second).skuId);
    expect(avatar.getSnapshot().outfit.top).toEqual(worn(first));
    actions.updateQuantity(variant(first).skuId, 0);
    expect(cartTotal(cart.getSnapshot())).toBe(0);
    expect(avatar.getSnapshot().outfit.top).toBeNull();
  });
});

describe('independent outfit transitions', () => {
  it('resets every wardrobe layer and history without removing bag items or restoring old separates on the next purchase', () => {
    const { cart, avatar, actions, add } = setup();
    [piece('top'), piece('dress'), piece('hat'), piece('shoes')].forEach(add);
    const bagBefore = cart.getSnapshot();
    createAvatarActions(avatar).reset();
    expect(avatar.getSnapshot()).toEqual(initialAvatar());
    expect(cart.getSnapshot()).toBe(bagBefore);
    const bottom = piece('bottom', 'store-03');
    add(bottom);
    expect(avatar.getSnapshot().outfit.bottom).toEqual(worn(bottom));
    expect(avatar.getSnapshot().outfit.top).toBeNull();
    expect(avatar.getSnapshot().outfit.dress).toBeNull();
    actions.remove(variant(piece('hat')).skuId);
    expect(avatar.getSnapshot().outfit.bottom).toEqual(worn(bottom));
    expect(avatar.getSnapshot().addOrder).toEqual([worn(bottom)]);
  });
  it('tries on without purchasing, publishes repeat hearts and preserves the preview when an unrelated bag item is removed', () => {
    const { cart, avatar, actions, add } = setup();
    const tryOn = createTryOnActions(avatar);
    const top = piece('top');
    const bottom = piece('bottom', 'store-03');
    let events = 0;
    const unsubscribe = tryOn.subscribe(() => events++);
    expect(tryOn.tryOn(top.id, variant(top).skuId)).toBe(true);
    expect(tryOn.tryOn(top.id, variant(top).skuId)).toBe(true);
    expect(events).toBe(2);
    expect(cart.getSnapshot().lines).toEqual([]);
    expect(avatar.getSnapshot().outfit.top).toEqual(worn(top));
    expect(tryOn.tryOn(top.id, variant(bottom).skuId)).toBe(false);
    const soldOut = products.find(p => p.variants.some(v => !v.available))!;
    expect(tryOn.tryOn(soldOut.id, soldOut.variants.find(item => !item.available)!.skuId)).toBe(false);
    expect(events).toBe(2);
    add(bottom);
    actions.remove(variant(bottom).skuId);
    expect(avatar.getSnapshot().outfit.top).toEqual(worn(top));
    expect(avatar.getSnapshot().outfit.bottom).toBeNull();
    expect(cart.getSnapshot().lines).toEqual([]);
    unsubscribe();
    tryOn.tryOn(top.id, variant(top).skuId);
    expect(events).toBe(2);
  });
  it('combines labels, handles dresses and restores the untouched separate', () => {
    const { cart, avatar, add } = setup();
    const top = piece('top');
    const bottom = piece('bottom', 'store-03');
    const outerwear = piece('outerwear', 'store-02');
    const hat = piece('hat', 'store-06');
    const shoes = piece('shoes', 'store-04');
    [top, bottom, outerwear, hat, shoes].forEach(add);
    const dress = piece('dress', 'store-05');
    add(dress);
    expect(avatar.getSnapshot().outfit).toEqual({ top: null, bottom: null, dress: worn(dress), outerwear: worn(outerwear), headwear: worn(hat), shoes: worn(shoes) });
    expect(avatar.getSnapshot().previousSeparates).toEqual({ top: worn(top), bottom: worn(bottom) });
    const newTop = piece('top', 'store-02');
    add(newTop);
    expect(avatar.getSnapshot().outfit).toEqual({ top: worn(newTop), bottom: worn(bottom), dress: null, outerwear: worn(outerwear), headwear: worn(hat), shoes: worn(shoes) });
    expect(cartCount(cart.getSnapshot())).toBe(7);
    expect(isAvatarState(avatar.getSnapshot())).toBe(true);
  });
  it('also restores the previous top when leaving a dress via a bottom purchase', () => {
    const { avatar, add } = setup();
    const top = piece('top');
    const bottom = piece('bottom');
    const dress = piece('dress');
    const newBottom = piece('bottom', 'store-03');
    [top, bottom, dress, newBottom].forEach(add);
    expect(avatar.getSnapshot().outfit.top).toEqual(worn(top));
    expect(avatar.getSnapshot().outfit.bottom).toEqual(worn(newBottom));
    expect(avatar.getSnapshot().outfit.dress).toBeNull();
  });
  it('falls back through remaining purchase order when removing worn pieces', () => {
    const { avatar, actions, add } = setup();
    const top = piece('top');
    const bottom = piece('bottom');
    const dress = piece('dress');
    const latest = piece('top', 'store-02');
    [top, bottom, dress, latest].forEach(add);
    actions.remove(variant(latest).skuId);
    expect(avatar.getSnapshot().outfit.dress).toEqual(worn(dress));
    actions.remove(variant(dress).skuId);
    expect(avatar.getSnapshot().outfit.top).toEqual(worn(top));
    expect(avatar.getSnapshot().outfit.bottom).toEqual(worn(bottom));
    expect(avatar.getSnapshot().outfit.dress).toBeNull();
    expect(isAvatarState(avatar.getSnapshot())).toBe(true);
  });
  it('persists both domains after a real commerce transition', () => {
    const data = new Map<string, string>();
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => { data.set(key, value); } };
    const cartOptions = { key: 'cart', storage, validate: isCartState };
    const avatarOptions = { key: 'avatar', storage, validate: isAvatarState };
    const cart = createStore<CartState>({ lines: [] }, cartOptions);
    const avatar = createStore(initialAvatar(), avatarOptions);
    const product = piece('dress', 'store-03');
    createCommerceActions(cart, avatar).add(product.id, variant(product).skuId);
    expect(createStore<CartState>({ lines: [] }, cartOptions).getSnapshot()).toEqual(cart.getSnapshot());
    expect(createStore(initialAvatar(), avatarOptions).getSnapshot().outfit.dress).toEqual(worn(product));
  });
});
