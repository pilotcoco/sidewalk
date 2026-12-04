import type { Product, ProductVariant } from '../types/catalog';

const currencies = {
  USD: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }),
  CNY: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'CNY', currencyDisplay: 'code', maximumFractionDigits: 2 }),
};
export const formatPrice = (price: number, currency: Product['currency'] = 'USD') => currencies[currency].format(price).replace(/\.00\b/, '');
export const variantPrice = (product: Product, variant: ProductVariant) => variant.price ?? product.price;
export const formatProductPrice = (product: Product, variant?: ProductVariant) =>
  `${!variant && product.priceMax && product.priceMax > product.price ? 'From ' : ''}${formatPrice(variant ? variantPrice(product, variant) : product.price, product.currency)}`;
