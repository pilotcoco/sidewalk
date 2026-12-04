import { AssetImage } from '../../components/media/AssetImage';
import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import type { Asset, Store } from '../../types/catalog';
import { browsingActions } from '../../state/browsing/browsing';

export function storeTheme(store: Store): CSSProperties {
  return { '--store-background': store.backgroundColor, '--store-foreground': store.foregroundColor, '--store-pattern': store.backgroundPattern ? `url("${store.backgroundPattern}")` : 'none', '--store-pattern-size': store.backgroundPatternSize ?? '350px auto', '--store-pattern-opacity': store.backgroundPatternOpacity ?? 1, '--store-accent': store.theme.accent } as CSSProperties;
}

export function StoreEntry({ store }: { store: Store }) {
  return <div className="storefront-ending"><Link className="store-entry" to={`/stores/${store.slug}`} onClick={browsingActions.saveStreetPosition}>Step inside the store</Link></div>;
}

export function ChapterLabel({ store }: { store: Store }) {
  return <div className="chapter-label"><span>{store.textLogo ? <span className="brand-text-logo">{store.name}</span> : store.source ? <AssetImage className="brand-source-logo" src={store.source.logo.src} alt={store.source.logo.alt} width={store.source.logo.width} height={store.source.logo.height} /> : store.name}</span><span className="chapter-art-direction">{store.artDirection}</span></div>;
}

export function CampaignImage({ store }: { store: Store }) {
  return <header className={`brand-campaign brand-campaign--${store.slug}`}><h2 className="sr-only" id={`${store.id}-title`}>{store.name}</h2>{store.campaignImage && <EditorialImage asset={store.campaignImage} />}</header>;
}

export function EditorialImage({ asset, className = '', caption }: { asset: Asset; className?: string; caption?: string }) {
  return <figure className={`editorial-image ${className}`}><AssetImage src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} loading="lazy" decoding="async" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}

export function StudioVisit({ store, compact = false }: { store: Store; compact?: boolean }) {
  if (store.centeredEntry) return <div className="store-visit-entry"><StoreEntry store={store} /></div>;
  return <div className={`studio-visit ${compact ? 'studio-visit--compact' : ''}`}>
    <EditorialImage asset={store.physicalStoreImage} caption={store.source ? `From ${store.name}’s collection` : 'Illustrative studio photograph'} />
    <div className="studio-address"><div className="studio-address-copy"><p className="eyebrow">{store.source ? 'Meet the label' : 'Visit our Shanghai studio'}</p><h3>{store.district}</h3><p>{store.physicalStoreAddress}</p>{store.source ? <a className="brand-source-link" href={store.source.url} target="_blank" rel="noreferrer">Official collection &amp; profile</a> : <small>Fictional location · Demo imagery</small>}</div><StoreEntry store={store} /></div>
  </div>;
}

export function DesignerNote({ store }: { store: Store }) {
  return <div className="designer-note"><p className="eyebrow">{store.source ? 'About the label' : `A note from ${store.designerName}`}</p><blockquote>{store.shortDescription}</blockquote></div>;
}
