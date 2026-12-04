import storeData from './stores/stores.json';
import productData from './products/products.json';
import houseData from './heroHouses.json';
import housePresentation from './heroHousePresentation.json';
import storeOrder from './storeOrder.json';
import legacyCdou from './legacy/cdou-before-selected.json';
import type { Asset, Product, Store } from '../types/catalog';

// The JSON catalogs are the only source of display copy, images and SKU mappings.
export const stores: Store[] = storeOrder.map(slug => {
  const store = storeData.find(store => store.slug === slug);
  if (!store) throw new Error(`Missing storefront: ${slug}`);
  return store;
});
export const products: Product[] = productData as Product[];
export interface HeroHouse extends Asset { id: string; roofTop: number; storeId: string | null; hoverColor: string }
export const heroHouses: HeroHouse[] = houseData.map((house, index) => ({ ...house, storeId: stores[index]?.id ?? null, hoverColor: (housePresentation as Record<string, { color: string }>)[house.id].color }));
export const storeById = Object.fromEntries(stores.map((store) => [store.id, store]));
// Retired records hydrate existing bags/wardrobes only. They never enter active
// grids or categories, and cannot be newly purchased or tried on.
const archivedCdou: Product[] = (legacyCdou as Product[]).map(product => ({ ...product, archived: true, variants: product.variants.map(variant => ({ ...variant, available: false })) }));
const legacyById = Object.fromEntries(archivedCdou.map(product => [product.id, product]));
export const productById: Record<string, Product> = { ...legacyById, ...Object.fromEntries(products.map((product) => [product.id, product])) };
export function getStoreBySlug(slug: string | undefined) {
  return stores.find((store) => store.slug === slug);
}
export function getStoreProducts(store: Store, featured = false) {
  return (featured ? store.featuredProductIds : store.productIds).map((id) => productById[id]);
}
export function findVariant(productId: string, skuId: string) {
  return productById[productId]?.variants.find((variant) => variant.skuId === skuId)
    ?? legacyById[productId]?.variants.find((variant) => variant.skuId === skuId);
}
