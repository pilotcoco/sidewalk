import { cartStore, createCartActions } from '../cart/cart';
import type { CartState } from '../cart/cart';
import { avatarStore } from '../avatar/avatar';
import type { AvatarState, WornItem } from '../avatar/avatar';
import { reconcileOutfit, wearItem } from '../avatar/outfit';
import type { StateStore } from '../store';

export interface ItemAddedEvent extends WornItem { type: 'item-added'; quantity: number }

export function createCommerceActions(cart: StateStore<CartState>, avatar: StateStore<AvatarState>) {
  const cartActions = createCartActions(cart);
  const listeners = new Set<(event: ItemAddedEvent) => void>();
  // Removing a purchased SKU must not clear unrelated garments tried on without
  // adding to the bag. Replay all remaining wardrobe choices in their order.
  const reconcile = (removedSku: string) => avatar.update((state) => reconcileOutfit(state, new Set(state.addOrder.filter(item => item.skuId !== removedSku).map(item => item.skuId))));
  return {
    add(productId: string, skuId: string, quantity = 1): boolean {
      if (!cartActions.add(productId, skuId, quantity)) return false;
      const event: ItemAddedEvent = { type: 'item-added', productId, skuId, quantity };
      avatar.update((state) => wearItem(state, { productId, skuId }));
      listeners.forEach((listener) => listener(event));
      return true;
    },
    remove(skuId: string) {
      if (!cart.getSnapshot().lines.some((line) => line.skuId === skuId)) return;
      cartActions.remove(skuId);
      reconcile(skuId);
    },
    updateQuantity(skuId: string, quantity: number): boolean {
      if (!cartActions.updateQuantity(skuId, quantity)) return false;
      if (quantity === 0) reconcile(skuId);
      return true;
    },
    // A future avatar animation can subscribe without owning cart state.
    subscribeToAdds(listener: (event: ItemAddedEvent) => void) {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
}

export const commerceActions = createCommerceActions(cartStore, avatarStore);
