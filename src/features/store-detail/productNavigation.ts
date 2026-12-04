import type { Store } from '../../types/catalog';
import { storeById } from '../../data/catalog';
import type { Product } from '../../types/catalog';

export const detailId = (productId: string) => `${productId}-detail`;
export const productDetailPath = (product: Product) => `/stores/${storeById[product.storeId].slug}#${detailId(product.id)}`;

export function productFromHash(store: Pick<Store, 'productIds'>, hash: string): string | null {
  let value: string;
  try { value = decodeURIComponent(hash.replace(/^#/, '')); } catch { return null; }
  const productId = value.endsWith('-detail') ? value.slice(0, -7) : value;
  return store.productIds.includes(productId) ? productId : null;
}

export function detailInsertionIndex(ids: readonly string[], selectedId: string | null, columns = 4): number {
  const index = selectedId ? ids.indexOf(selectedId) : -1;
  if (index < 0 || !Number.isInteger(columns) || columns < 1) return -1;
  return Math.min(ids.length - 1, Math.floor(index / columns) * columns + columns - 1);
}
