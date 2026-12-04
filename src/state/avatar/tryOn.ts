import { findVariant, productById } from '../../data/catalog';
import { avatarStore } from './avatar';
import type { AvatarState, WornItem } from './avatar';
import { wearItem } from './outfit';
import type { StateStore } from '../store';
import { browserStorage, createStore, isRecord } from '../store';

export interface TryOnHistory { productIds: string[] }
export const isTryOnHistory = (value: unknown): value is TryOnHistory => isRecord(value) && Array.isArray(value.productIds)
  && value.productIds.every(id => typeof id === 'string' && Boolean(productById[id]))
  && new Set(value.productIds).size === value.productIds.length;
export const tryOnHistoryStore = createStore<TryOnHistory>({ productIds: [] }, {
  key: 'sidewalk.marketplace.tried-on.v1', storage: browserStorage('localStorage'),
  validate: isTryOnHistory,
});

// Trying a garment changes only the independent wardrobe, never the bag.
export function createTryOnActions(avatar: StateStore<AvatarState>, history = createStore<TryOnHistory>({ productIds: [] })) {
  const listeners = new Set<(item: WornItem) => void>();
  return {
    tryOn(productId: string, skuId: string) {
      if (!productById[productId]?.avatarSlot || !findVariant(productId, skuId)?.available) return false;
      const item = { productId, skuId };
      avatar.update(state => wearItem(state, item));
      if (!history.getSnapshot().productIds.includes(productId)) history.update(state => ({ productIds: [...state.productIds, productId] }));
      listeners.forEach(listener => listener(item));
      return true;
    },
    subscribe(listener: (item: WornItem) => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}

export const tryOnActions = createTryOnActions(avatarStore, tryOnHistoryStore);
