import type { Product } from '../../types/catalog';

export interface VariantSelection { color: string; size: string }
export function selectedVariant(product: Product, selection: VariantSelection) {
  return product.variants.find((variant) => variant.color === selection.color && variant.size === selection.size && variant.available);
}
export function sizeAvailable(product: Product, color: string, size: string) {
  return product.variants.some((variant) => (!color || variant.color === color) && variant.size === size && variant.available);
}
export function changeColor(product: Product, selection: VariantSelection, color: string): VariantSelection {
  if (!product.variants.some((variant) => variant.color === color && variant.available)) return selection;
  return { color, size: sizeAvailable(product, color, selection.size) ? selection.size : '' };
}
export function changeSize(product: Product, selection: VariantSelection, size: string): VariantSelection {
  if (!sizeAvailable(product, selection.color, size)) return selection;
  return { ...selection, size };
}
