import { findVariant, productById } from '../../data/catalog';
import { browserStorage, createStore, isRecord } from '../store';
import type { StateStore } from '../store';
import type { Product } from '../../types/catalog';
import { variantPrice } from '../../utils/format';

export interface CartLine { productId: string; skuId: string; quantity: number; unitPrice: number }
export interface CartState { lines: CartLine[] }
export const CART_KEY = 'sidewalk.marketplace.cart.v1';

export function isCartState(value: unknown): value is CartState {
  if (!isRecord(value) || !Array.isArray(value.lines)) return false;
  const seen = new Set<string>();
  return value.lines.every((line: unknown) => {
    if (!isRecord(line) || typeof line.productId !== 'string' || typeof line.skuId !== 'string') return false;
    const product = productById[line.productId];
    const variant = findVariant(line.productId, line.skuId);
    if (!product || !variant || product.purchaseMode === 'preview' || seen.has(line.skuId)) return false;
    seen.add(line.skuId);
    return typeof line.quantity === 'number' && Number.isSafeInteger(line.quantity) && line.quantity > 0
      && typeof line.unitPrice === 'number' && Number.isFinite(line.unitPrice) && line.unitPrice === variantPrice(product, variant);
  });
}

export const cartStore = createStore<CartState>({ lines: [] }, {
  key: CART_KEY, storage: browserStorage('localStorage'), validate: isCartState,
});

// Cart-only operations. User purchases go through the commerce actions so the
// separate outfit domain receives the same successful purchase event.
export function createCartActions(store: StateStore<CartState>) {
  return {
    add(productId: string, skuId: string, quantity = 1): boolean {
      const product = productById[productId];
      const variant = findVariant(productId, skuId);
      const existing = store.getSnapshot().lines.find((line) => line.skuId === skuId);
      if (!product || product.purchaseMode === 'preview' || !variant?.available || !Number.isSafeInteger(quantity) || quantity <= 0
        || !Number.isSafeInteger((existing?.quantity ?? 0) + quantity)) return false;
      store.update(({ lines }) => {
        const exists = lines.some((line) => line.skuId === skuId);
        return { lines: exists
          ? lines.map((line) => line.skuId === skuId ? { ...line, quantity: line.quantity + quantity } : line)
          : [...lines, { productId, skuId, quantity, unitPrice: variantPrice(product, variant) }] };
      });
      return true;
    },
    remove(skuId: string) {
      store.update(({ lines }) => ({ lines: lines.filter((line) => line.skuId !== skuId) }));
    },
    updateQuantity(skuId: string, quantity: number): boolean {
      const current = store.getSnapshot().lines.find((line) => line.skuId === skuId);
      if (!current || !Number.isSafeInteger(quantity) || quantity < 0
        || (quantity > current.quantity && !findVariant(current.productId, skuId)?.available)) return false;
      store.update(({ lines }) => ({ lines: lines.flatMap((line) => line.skuId !== skuId ? [line] : quantity === 0 ? [] : [{ ...line, quantity }]) }));
      return true;
    },
  };
}
export const cartActions = createCartActions(cartStore);
export const cartCount = (state: CartState) => state.lines.reduce((sum, line) => sum + line.quantity, 0);
export const cartTotals = (state: CartState) => state.lines.reduce<Partial<Record<Product['currency'], number>>>((totals, line) => {
  const currency = productById[line.productId].currency;
  totals[currency] = ((totals[currency] ?? 0) * 100 + Math.round(line.unitPrice * 100) * line.quantity) / 100;
  return totals;
}, {});
export const cartTotal = (state: CartState) => {
  const totals = Object.values(cartTotals(state));
  if (totals.length > 1) throw new Error('Mixed currencies require separate subtotals.');
  return totals[0] ?? 0;
};
