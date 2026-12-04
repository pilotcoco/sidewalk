import { productById } from '../../data/catalog';
import { browserStorage, createStore, isRecord } from '../store';
import type { StateStore } from '../store';

export interface WishlistState { productIds: string[] }
export const WISHLIST_KEY = 'sidewalk.marketplace.wishlist.v1';
export function isWishlistState(value: unknown): value is WishlistState {
  return isRecord(value) && Array.isArray(value.productIds)
    && value.productIds.every((id) => typeof id === 'string' && Boolean(productById[id]))
    && new Set(value.productIds).size === value.productIds.length;
}
export const wishlistStore = createStore<WishlistState>({ productIds: [] }, {
  key: WISHLIST_KEY, storage: browserStorage('localStorage'), validate: isWishlistState,
});
export function createWishlistActions(store: StateStore<WishlistState>) {
  return {
    toggle(productId: string) {
      if (!productById[productId]) return;
      store.update(({ productIds }) => ({ productIds: productIds.includes(productId)
        ? productIds.filter((id) => id !== productId) : [...productIds, productId] }));
    },
  };
}
export const wishlistActions = createWishlistActions(wishlistStore);
