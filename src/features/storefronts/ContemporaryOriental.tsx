import type { Store } from '../../types/catalog';
import { FeaturedProducts } from './FeaturedProducts';
import { ChapterLabel, EditorialImage, StudioVisit, storeTheme } from './shared';

export function ContemporaryOriental({ store }: { store: Store }) {
  return <section id={store.id} className="storefront oriental-store" data-store-id={store.id} data-layout="scrolling-scroll" style={storeTheme(store)} aria-labelledby={`${store.id}-title`}>
    <ChapterLabel store={store} />
    <header className="oriental-intro"><div className="oriental-title"><h2 className="sr-only" id={`${store.id}-title`}>{store.name}</h2><p className="oriental-statement">{store.editorial.headline.map((line, index) => index ? <em key={line}>{line}</em> : <span key={line}>{line}</span>)}</p></div><div className={`oriental-editorial${store.campaignImage ? ' oriental-editorial--campaign' : ''}`}><EditorialImage asset={store.campaignImage ?? store.lookbookImages[0]} className="oriental-campaign" /></div></header>
    <FeaturedProducts store={store} />
    <StudioVisit store={store} compact />
  </section>;
}
