import { findVariant, productById } from '../../data/catalog';
import { initialAvatar } from './avatar';
import type { AvatarState, WornItem } from './avatar';

// Pure transitions shared by commerce now and the visual avatar in Phase 06.
export function wearItem(state: AvatarState, item: WornItem): AvatarState {
  if (!findVariant(item.productId, item.skuId)?.available) return state;
  return replayWornItem(state, item);
}

function replayWornItem(state: AvatarState, item: WornItem): AvatarState {
  const product = productById[item.productId];
  if (!product?.avatarSlot || !findVariant(item.productId, item.skuId)) return state;
  const outfit = { ...state.outfit };
  let previousSeparates = { ...state.previousSeparates };
  if (product.avatarSlot === 'dress') {
    if (!outfit.dress) previousSeparates = { top: outfit.top, bottom: outfit.bottom };
    outfit.top = null;
    outfit.bottom = null;
    outfit.dress = item;
  } else if (product.avatarSlot === 'top' || product.avatarSlot === 'bottom') {
    if (outfit.dress) {
      outfit.top = previousSeparates.top;
      outfit.bottom = previousSeparates.bottom;
      outfit.dress = null;
    }
    outfit[product.avatarSlot] = item;
    previousSeparates = { top: outfit.top, bottom: outfit.bottom };
  } else outfit[product.avatarSlot] = item;
  return { outfit, previousSeparates, addOrder: [...state.addOrder.filter((entry) => entry.skuId !== item.skuId), item] };
}

export function reconcileOutfit(state: AvatarState, remainingSkus: ReadonlySet<string>): AvatarState {
  return state.addOrder.filter((item) => remainingSkus.has(item.skuId)).reduce(replayWornItem, initialAvatar());
}
