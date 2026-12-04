import type { Store } from '../../types/catalog';
import { getStoreProducts } from '../../data/catalog';
import { ProductCard } from '../../components/product/ProductCard';

export function FeaturedProducts({ store }: { store: Store }) {
  return <div className="featured-product-grid" aria-label={`${store.name} featured pieces`}>
    {getStoreProducts(store, true).map(product => <ProductCard key={product.id} product={product} />)}
  </div>;
}
