import { useLayoutEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { categories, categoryProducts } from '../data/categories';
import { products } from '../data/catalog';
import { browsingStore } from '../state/browsing/browsing';
import { AvatarArea } from '../components/avatar/AvatarArea';
import { StoreProductGrid } from '../features/store-detail/StoreProductGrid';
import { detailId, productFromHash } from '../features/store-detail/productNavigation';
import { headerHeight } from '../utils/scroll';
import { NotFoundPage } from './NotFoundPage';

export function CategoryPage() {
  const { category: categoryId } = useParams();
  const category = categories.find(category => category.id === categoryId);
  const location = useLocation();
  const navigate = useNavigate();
  const collection = useMemo(() => ({ productIds: categoryProducts(categoryId, products).map(product => product.id) }), [categoryId]);
  const expandedProductId = productFromHash(collection, location.hash);
  const previous = useRef<{ category: string; product: string | null } | null>(null);
  useLayoutEffect(() => {
    if (!category) return;
    browsingStore.update(state => ({ ...state, pageType: 'category', expandedProductId }));
    document.title = `${category.label} — Sidewalk`;
    const last = previous.current;
    previous.current = { category: category.id, product: expandedProductId };
    const frame = requestAnimationFrame(() => {
      const closeTarget = last?.category === category.id && !expandedProductId ? last.product : null;
      const target = document.getElementById(expandedProductId ? detailId(expandedProductId) : closeTarget ?? '');
      if (target) {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - headerHeight() - 24, behavior: 'instant' });
        target.querySelector<HTMLElement>(expandedProductId ? '[data-detail-heading]' : '.product-open-image')?.focus({ preventScroll: true });
      } else if (last?.category !== category.id) window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [category, expandedProductId]);
  if (!category) return <NotFoundPage />;
  const select = (id: string | null) => navigate({ pathname: location.pathname, hash: id ? detailId(id) : '' }, { replace: true });
  return <main id="main-content" tabIndex={-1} className="store-layout category-layout">
    <div className="store-page-content category-content">
      <div className="store-return"><Link className="text-link" to="/" state={{ restoreStreet: true }}>← Back to the street</Link><span className="eyebrow">Across all labels</span></div>
      <header className="store-page-identity"><p className="eyebrow">Walk by category</p><h1>{category.label}</h1><p className="store-page-collection-title">{collection.productIds.length} pieces, independent points of view.</p></header>
      <StoreProductGrid store={collection} showBrands expandedProductId={expandedProductId} onToggle={id => select(id === expandedProductId ? null : id)} onClose={() => select(null)} />
    </div>
    <AvatarArea showPresence={false} />
  </main>;
}
