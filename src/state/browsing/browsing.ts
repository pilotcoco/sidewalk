import { storeById, stores } from '../../data/catalog';
import { browserStorage, createStore, isRecord } from '../store';

export interface StreetBookmark { scrollY: number; activeStoreId: string }
export interface BrowsingState {
  activeStoreId: string;
  pageType: 'home' | 'store' | 'category' | 'not-found';
  expandedProductId: string | null;
}
export const browsingStore = createStore<BrowsingState>({ activeStoreId: stores[0].id, pageType: 'home', expandedProductId: null });
export const BROWSING_KEY = 'sidewalk.marketplace.street.v1';
export function isStreetBookmark(value: unknown): value is StreetBookmark {
  return isRecord(value) && typeof value.scrollY === 'number' && Number.isFinite(value.scrollY)
    && value.scrollY >= 0 && typeof value.activeStoreId === 'string' && Boolean(storeById[value.activeStoreId]);
}
// A tab-scoped bookmark also survives refreshing inside a store before returning.
export const streetBookmark = createStore<StreetBookmark>({ scrollY: 0, activeStoreId: stores[0].id }, {
  key: BROWSING_KEY, storage: browserStorage('sessionStorage'), validate: isStreetBookmark,
});
export const browsingActions = {
  setActiveStore(activeStoreId: string) {
    if (!storeById[activeStoreId] || browsingStore.getSnapshot().activeStoreId === activeStoreId) return;
    browsingStore.update((state) => ({ ...state, activeStoreId }));
  },
  saveStreetPosition() {
    streetBookmark.update({ scrollY: window.scrollY, activeStoreId: browsingStore.getSnapshot().activeStoreId });
  },
  resetStreetPosition() {
    streetBookmark.update({ scrollY: 0, activeStoreId: stores[0].id });
    browsingActions.setActiveStore(stores[0].id);
  },
};
