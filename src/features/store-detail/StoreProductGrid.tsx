import type { CSSProperties } from 'react';
import type { Store } from '../../types/catalog';
import { productById } from '../../data/catalog';
import { ProductCard } from '../../components/product/ProductCard';
import { ProductDetail } from './ProductDetail';
import { detailInsertionIndex } from './productNavigation';

export function StoreProductGrid({ store, expandedProductId, onToggle, onClose, columns = 4, showBrands = false }: { columns?: number; showBrands?: boolean; store: Pick<Store, 'productIds'>; expandedProductId: string | null; onToggle: (productId: string) => void; onClose: () => void }) {
  const insertion = detailInsertionIndex(store.productIds, expandedProductId, columns);
  return <div className="store-product-grid" style={{ '--product-columns': columns } as CSSProperties} data-columns={columns} data-testid="store-product-grid">{store.productIds.map(id => productById[id]).flatMap((product, index) => [
    <ProductCard key={product.id} product={product} showBrand={showBrands} expanded={expandedProductId === product.id} onOpen={() => onToggle(product.id)} />,
    ...(index === insertion && expandedProductId ? [<ProductDetail key={`detail-${expandedProductId}`} product={productById[expandedProductId]} onClose={onClose} />] : [])
   ])}</div>;
}
