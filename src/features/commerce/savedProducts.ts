import { productById } from '../../data/catalog';
import { tryOnHistoryStore } from '../../state/avatar/tryOn';
import type { TryOnHistory } from '../../state/avatar/tryOn';
import { wishlistStore } from '../../state/wishlist/wishlist';
import type { WishlistState } from '../../state/wishlist/wishlist';
import { useStore } from '../../state/store';
import type { StateStore } from '../../state/store';

// Older likes and explicit detail-page saves share one visible, deduplicated list.
export function savedProductIds(wishlist: WishlistState, history: TryOnHistory) {
  return [...new Set([...wishlist.productIds, ...history.productIds])];
}
export function createSavedProductActions(wishlist: StateStore<WishlistState>, history: StateStore<TryOnHistory>) {
  const remove = (id: string) => {
    for (const store of [wishlist, history]) if (store.getSnapshot().productIds.includes(id)) store.update(state => ({ productIds: state.productIds.filter(item => item !== id) }));
  };
  return { remove, toggle(id: string) {
    if (!productById[id]) return;
    if (savedProductIds(wishlist.getSnapshot(), history.getSnapshot()).includes(id)) remove(id);
    else wishlist.update(state => ({ productIds: [...state.productIds, id] }));
  } };
}
export const savedProductActions = createSavedProductActions(wishlistStore, tryOnHistoryStore);
export function useSavedProducts() {
  return { productIds: savedProductIds(useStore(wishlistStore), useStore(tryOnHistoryStore)) };
}
