import { AssetImage } from '../components/media/AssetImage';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { getStoreBySlug } from '../data/catalog';
import { browsingActions, browsingStore } from '../state/browsing/browsing';
import { AvatarArea } from '../components/avatar/AvatarArea';
import { EditorialImage, storeTheme } from '../features/storefronts/shared';
import { StoreProductGrid } from '../features/store-detail/StoreProductGrid';
import { detailId, productFromHash } from '../features/store-detail/productNavigation';
import { NotFoundPage } from './NotFoundPage';
import { headerHeight } from '../utils/scroll';

export function StorePage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const store = getStoreBySlug(slug);
  const expandedProductId = store ? productFromHash(store, location.hash) : null;
  const previous = useRef<{ storeId: string; productId: string } | null>(null);
  // Wait until BrowserRouter has subscribed before replacing a legacy anchor.
  useEffect(() => {
    if (expandedProductId && location.hash !== `#${detailId(expandedProductId)}`) {
      navigate({ pathname: location.pathname, hash: detailId(expandedProductId) }, { replace: true });
    }
  }, [expandedProductId, location.hash, location.pathname, navigate]);
  useLayoutEffect(() => {
    if (!store) return;
    browsingStore.update(state => ({ ...state, pageType: 'store', expandedProductId }));
    browsingActions.setActiveStore(store.id);
    document.title = `${store.name} — Sidewalk`;
    const last = previous.current;
    previous.current = expandedProductId ? { storeId: store.id, productId: expandedProductId } : null;
    const frame = requestAnimationFrame(() => {
      if (expandedProductId) {
        const panel = document.getElementById(detailId(expandedProductId));
        if (!panel) return;
        window.scrollTo({ top: panel.getBoundingClientRect().top + window.scrollY - headerHeight() - 24, behavior: 'instant' });
        panel.querySelector<HTMLElement>('[data-detail-heading]')?.focus({ preventScroll: true });
      } else if (last?.storeId === store.id) {
        const card = document.getElementById(last.productId);
        if (card) {
          window.scrollTo({ top: card.getBoundingClientRect().top + window.scrollY - headerHeight() - 24, behavior: 'instant' });
          card.querySelector<HTMLElement>('.product-open-image')?.focus({ preventScroll: true });
        }
      } else window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [store, expandedProductId, location.hash, location.pathname, navigate]);
  if (!store) return <NotFoundPage />;
  const selectProduct = (productId: string | null) => navigate({ pathname: location.pathname, hash: productId ? detailId(productId) : '' }, { replace: true });
  return <main id="main-content" tabIndex={-1} className="store-layout" data-testid="store-layout">
    <div className="store-page-content" data-testid="store-page-content" data-store-layout={store.layoutType} style={storeTheme(store)}>
      <div className="store-return"><Link className="text-link" to="/" state={{ restoreStreet: true }}>← Back to the street</Link><span className="eyebrow">{store.source ? 'Independent label' : 'Independent Shanghai · Demo label'}</span></div>
      <header className="store-page-identity"><p className="eyebrow">{store.artDirection}</p><h1>{store.name}</h1><p className="store-page-collection-title">{store.editorial.collectionTitle}</p></header>
      <div className="store-page-introduction"><EditorialImage asset={store.heroImage} className="store-page-campaign" caption={store.editorial.imageCaption} /><div><p className="designer-byline">{store.source ? 'About the label' : `A point of view by ${store.designerName}`}</p><p className="designer-copy">{store.fullDescription}</p><div className="store-page-studio"><AssetImage src={store.source?.logo.src ?? store.physicalStoreImage.src} alt={store.source?.logo.alt ?? store.physicalStoreImage.alt} width={128} height={96} /><div><h2>{store.source ? 'Meet the label' : 'Visit our Shanghai studio'}</h2><p>{store.district}</p><p>{store.physicalStoreAddress}</p>{store.source ? <a className="brand-source-link" href={store.source.url} target="_blank" rel="noreferrer">Official collection &amp; profile</a> : <small>Fictional location · Illustrative photograph</small>}</div></div></div></div>
      <div id="store-collection" className="collection-heading"><h2>The collection</h2><span>{store.productIds.length} pieces · {store.source ? 'Captured collection' : 'Demo products'}</span></div>
      <StoreProductGrid store={store} expandedProductId={expandedProductId} onToggle={id => selectProduct(id === expandedProductId ? null : id)} onClose={() => selectProduct(null)} />
      <footer className="store-page-footer"><Link className="text-link" to="/" state={{ restoreStreet: true }}>← Back to the street</Link></footer>
    </div>
    <AvatarArea />
  </main>;
}
