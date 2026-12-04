import { describe, it, expect } from 'vitest';
import { products } from '../src/data/catalog';
import { createStore } from '../src/state/store';
import { createSavedProductActions, savedProductIds } from '../src/features/commerce/savedProducts';
import { initialAvatar } from '../src/state/avatar/avatar';
import { createTryOnActions } from '../src/state/avatar/tryOn';

describe('saved hearts and their visible count', () => {
  it('counts previous try-on likes and explicit saves once, including repeated likes', () => {
    const pieces = products.filter(p => p.avatarSlot && p.variants.some(v => v.available)).slice(0,2);
    const wishlist = createStore({productIds: [pieces[0].id]});
    const history = createStore({productIds: [] as string[]});
    const avatar = createStore(initialAvatar());
    const tryOn = createTryOnActions(avatar, history);
    for (const p of [pieces[0],pieces[1],pieces[0]]) expect(tryOn.tryOn(p.id,p.variants.find(v=>v.available)!.skuId)).toBe(true);
    expect(savedProductIds(wishlist.getSnapshot(),history.getSnapshot())).toEqual(pieces.map(p=>p.id));
    const outfit = avatar.getSnapshot();
    const actions = createSavedProductActions(wishlist,history);
    actions.remove(pieces[0].id);
    expect(savedProductIds(wishlist.getSnapshot(),history.getSnapshot())).toEqual([pieces[1].id]);
    expect(avatar.getSnapshot()).toBe(outfit);
    actions.toggle('unknown');
    expect(savedProductIds(wishlist.getSnapshot(),history.getSnapshot())).toEqual([pieces[1].id]);
    actions.toggle(pieces[1].id);
    expect(savedProductIds(wishlist.getSnapshot(),history.getSnapshot())).toEqual([]);
  });
});
