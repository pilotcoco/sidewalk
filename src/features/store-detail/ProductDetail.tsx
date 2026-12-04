import { AssetImage } from '../../components/media/AssetImage';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { Product } from '../../types/catalog';
import { storeById } from '../../data/catalog';
import { formatProductPrice } from '../../utils/format';
import { useProductPurchase } from '../commerce/useProductPurchase';
import { sizeAvailable } from '../commerce/selection';
import { savedProductActions, useSavedProducts } from '../../features/commerce/savedProducts';
import { ShoppingIcon } from '../../components/layout/ShoppingIcon';
import { detailId } from './productNavigation';

export function ProductDetail({ product, onClose }: { product: Product; onClose: () => void }) {
  const [imageIndex, setImageIndex] = useState(0);
  const purchase = useProductPurchase(product);
  const wishlist = useSavedProducts();
  const previewOnly = product.purchaseMode === 'preview';
  const saved = wishlist.productIds.includes(product.id);
  const image = product.images[imageIndex];
  const colors = [...new Map(product.variants.map(variant => [variant.color, variant.colorHex])).entries()];
  const sizes = [...new Set(product.variants.map(variant => variant.size))];
  return <section id={detailId(product.id)} className="inline-product-detail" data-expanded-product={product.id} aria-labelledby={`${product.id}-detail-title`} onKeyDown={(event) => { if (event.key === 'Escape') { event.stopPropagation(); onClose(); } }}>
    <button type="button" className="detail-close" onClick={onClose}><span>Close details</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg></button>
    <div className="detail-gallery"><figure className="detail-main-image"><AssetImage src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" /></figure><div className="detail-image-thumbnails" role="group" aria-label="Product images">{product.images.map((asset, index) => <button key={asset.src} type="button" aria-label={`View image ${index + 1} of ${product.images.length}`} aria-pressed={index === imageIndex} onClick={() => setImageIndex(index)}><AssetImage src={asset.src} alt="" width={64} height={80} loading="lazy" /></button>)}</div><p className="detail-image-caption">{image.alt}</p></div>
    <div className="detail-information"><p className="eyebrow">{storeById[product.storeId].name}</p><h2 id={`${product.id}-detail-title`} tabIndex={-1} data-detail-heading>{product.name}</h2><div className="detail-price-row"><p>{formatProductPrice(product, purchase.sku)}{product.currency === 'USD' && <small>USD</small>}</p><button type="button" className="detail-save" aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved} onClick={() => savedProductActions.toggle(product.id)}><ShoppingIcon kind="wishlist" /></button></div><p className="detail-description">{product.description}</p>
      {previewOnly ? <p className="detail-demo-note">Editorial preview. The name and price are demo values; purchasable specifications were not captured.</p> : <form className="detail-purchase" aria-label={`Choose options for ${product.name}`} onSubmit={(event) => { event.preventDefault(); purchase.add(); }}>
        <fieldset><legend>{product.optionLabel ?? 'Color'} <span>{purchase.selection.color || 'Choose a color'}</span></legend><div className={`detail-color-options${product.optionLabel && product.optionLabel !== 'Color' ? ' item-options' : ''}`}>{colors.map(([color, hex]) => {
          const available = product.variants.some(variant => variant.color === color && variant.available);
          return <button key={color} type="button" className="color-option" style={{ '--swatch-color': hex } as CSSProperties} aria-label={`${color}${available ? '' : ' — sold out'}`} title={`${color}${available ? '' : ' — sold out'}`} aria-pressed={purchase.selection.color === color} disabled={!available} onClick={() => purchase.chooseColor(color)}>{product.optionLabel && product.optionLabel !== 'Color' ? color : <span aria-hidden="true" />}</button>;
        })}</div></fieldset>
        <fieldset><legend>Size <span>{purchase.selection.size || 'Choose a size'}</span></legend><div className="detail-size-options">{sizes.map(size => {
          const available = sizeAvailable(product, purchase.selection.color, size);
          const label = available ? size : `${size} — sold out`;
          return <button key={size} type="button" aria-label={label} title={label} disabled={!available} aria-pressed={purchase.selection.size === size} onClick={() => purchase.chooseSize(size)}>{size}</button>;
        })}</div></fieldset>
        <button type="submit" className="detail-add" disabled={!purchase.sku}>Add to bag</button><p className="detail-purchase-feedback" role="status" aria-live="polite">{purchase.feedback}</p>
      </form>}
      <details className="detail-disclosure"><summary>Materials &amp; care</summary><p>{product.material}</p><p>{product.careInstructions}</p></details>
      <details className="detail-disclosure"><summary>Size guide</summary>{product.sizeGuide.length ? <table><caption>Illustrative measurements</caption><thead><tr><th scope="col">Size</th><th scope="col">Measurements</th></tr></thead><tbody>{product.sizeGuide.map(row => <tr key={row.size}><th scope="row">{row.size}</th><td>{row.measurements}</td></tr>)}</tbody></table> : <p>Measurements were not included in this capture. See the brand’s product page for its size guide.</p>}</details>
      {product.source ? <div className="detail-source"><a href={product.source.url} target="_blank" rel="noreferrer">View brand source</a><p>{product.source.recordType === 'editorial_product_concept' ? 'Brand note imagery · editorial demo name and price' : 'Captured product information · availability at time of capture'}</p><p>Pixel try-on uses a generic illustration.</p></div> : product.isDemo && <p className="detail-demo-note">Product imagery and specifications are illustrative.</p>}
    </div>
  </section>;
}
