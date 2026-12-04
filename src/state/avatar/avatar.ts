import { findVariant, productById } from '../../data/catalog';
import { browserStorage, createStore, isRecord } from '../store';
import type { StateStore } from '../store';
import type { AvatarSlot } from '../../types/catalog';

export interface WornItem { productId: string; skuId: string }
export const avatarSlots: AvatarSlot[] = ['top', 'bottom', 'dress', 'outerwear', 'headwear', 'shoes'];
export interface AvatarState {
  outfit: Record<AvatarSlot, WornItem | null>;
  previousSeparates: { top: WornItem | null; bottom: WornItem | null };
  addOrder: WornItem[];
}
export function initialAvatar(): AvatarState {
  return {
    outfit: { top: null, bottom: null, dress: null, outerwear: null, headwear: null, shoes: null },
    previousSeparates: { top: null, bottom: null },
    addOrder: [],
  };
}
function isWornItem(value: unknown, slot?: AvatarSlot): value is WornItem {
  return isRecord(value) && typeof value.productId === 'string' && typeof value.skuId === 'string'
    && Boolean(findVariant(value.productId, value.skuId))
    && (!slot || productById[value.productId]?.avatarSlot === slot);
}
export function isAvatarState(value: unknown): value is AvatarState {
  if (!isRecord(value) || !isRecord(value.outfit) || !isRecord(value.previousSeparates) || !Array.isArray(value.addOrder)) return false;
  const outfit = value.outfit;
  return avatarSlots.every((slot) => outfit[slot] === null || isWornItem(outfit[slot], slot))
    && (!outfit.dress || (!outfit.top && !outfit.bottom))
    && (value.previousSeparates.top === null || isWornItem(value.previousSeparates.top, 'top'))
    && (value.previousSeparates.bottom === null || isWornItem(value.previousSeparates.bottom, 'bottom'))
    && value.addOrder.every((item) => isWornItem(item));
}

// A corrected source category must not invalidate the entire saved wardrobe.
// Move existing choices to their current slot, retaining unrelated garments
// and order. Read migration never clears or rewrites the persisted raw value.
export function migrateAvatarState(value: unknown): unknown {
  if (isAvatarState(value) || !isRecord(value) || !isRecord(value.outfit) || !isRecord(value.previousSeparates) || !Array.isArray(value.addOrder)) return value;
  const choices = value.outfit;
  const separates = value.previousSeparates;
  if (!avatarSlots.every(slot => choices[slot] === null || isWornItem(choices[slot]))
    || ![separates.top, separates.bottom].every(item => item === null || isWornItem(item))
    || !value.addOrder.every(item => isWornItem(item))) return value;
  const state = value as unknown as AvatarState;
  const order = (item: WornItem) => state.addOrder.findIndex(entry => entry.skuId === item.skuId);
  const sorted = (items: (WornItem | null)[]) => items.filter((item): item is WornItem => item !== null).sort((a, b) => order(a) - order(b));
  const outfit = initialAvatar().outfit;
  for (const item of sorted(avatarSlots.map(slot => state.outfit[slot]))) {
    const slot = productById[item.productId].avatarSlot;
    if (slot) outfit[slot] = item;
  }
  const previousSeparates: AvatarState['previousSeparates'] = { top: null, bottom: null };
  for (const item of sorted([state.previousSeparates.top, state.previousSeparates.bottom])) {
    const slot = productById[item.productId].avatarSlot;
    if (slot === 'top' || slot === 'bottom') previousSeparates[slot] = item;
  }
  const migrated = { ...state, outfit, previousSeparates };
  return isAvatarState(migrated) ? migrated : value;
}
export const AVATAR_KEY = 'sidewalk.marketplace.avatar.v1';
export const avatarStore = createStore<AvatarState>(initialAvatar(), {
  key: AVATAR_KEY, storage: browserStorage('localStorage'), validate: isAvatarState, migrate: migrateAvatarState,
});
// Cart and outfit remain separate persisted domains. Commerce applies the pure
// transitions in outfit.ts; Phase 06 consumes these mappings for sprite rendering.
export function createAvatarActions(store: StateStore<AvatarState>) {
  return {
    setOutfit(next: AvatarState) { if (isAvatarState(next)) store.update(next); },
    reset() { store.update(initialAvatar()); },
  };
}
export const avatarActions = createAvatarActions(avatarStore);
