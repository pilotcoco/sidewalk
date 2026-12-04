import type { Store } from '../../types/catalog';
import { FeaturedProducts } from './FeaturedProducts';
import { ChapterLabel, DesignerNote, EditorialImage, StudioVisit, storeTheme } from './shared';

export function RomanticAtelier({ store }: { store: Store }) {
  return <section id={store.id} className="storefront atelier-store" data-store-id={store.id} data-layout="atelier-notebook" style={storeTheme(store)} aria-labelledby={`${store.id}-title`}>
    <ChapterLabel store={store} />
    <header className="atelier-intro"><p className="eyebrow">From the studio of {store.designerName}</p><h2 id={`${store.id}-title`}>{store.name}</h2><p className="atelier-statement">{store.editorial.headline.map(line => <span key={line}>{line}</span>)}</p></header>
    <div className="atelier-opening"><EditorialImage asset={store.lookbookImages[0]} className="atelier-portrait" caption={store.editorial.imageCaption} /><div className="atelier-letter"><span className="atelier-mark" aria-hidden="true">✳</span><DesignerNote store={store} /><p className="atelier-signature">{store.editorial.signoff}</p></div><EditorialImage asset={store.lookbookImages[1]} className="atelier-swatch" /></div>
    <div className="atelier-collection-heading"><p className="eyebrow">{store.editorial.collectionTitle}</p><span>{store.featuredProductIds.length} pieces, a few little notes.</span></div>
    <FeaturedProducts store={store} />
    <StudioVisit store={store} />
  </section>;
}
