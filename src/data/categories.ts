import type { Product } from '../types/catalog';

export const categories = [
  { id: 'tops', label: 'Tops', kinds: ['top'] },
  { id: 'bottoms', label: 'Bottoms', kinds: ['bottom'] },
  { id: 'dresses', label: 'Dresses & sets', kinds: ['dress'] },
  { id: 'outerwear', label: 'Outerwear', kinds: ['outerwear'] },
  { id: 'shoes', label: 'Shoes', kinds: ['shoes'] },
  { id: 'accessories', label: 'Accessories', kinds: ['hat', 'accessory'] },
] as const;

export function categoryProducts(id: string | undefined, products: readonly Product[]) {
  const category = categories.find(category => category.id === id);
  return category ? products.filter(product => (category.kinds as readonly string[]).includes(product.category)) : [];
}
