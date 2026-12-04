import { AssetImage } from '../media/AssetImage';
import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Product } from '../../types/catalog';
import { formatProductPrice } from '../../utils/format';
import { tryOnActions } from '../../state/avatar/tryOn';
import { browsingActions, browsingStore } from '../../state/browsing/browsing';
import { useProductPurchase } from '../../features/commerce/useProductPurchase';
import { sizeAvailable } from '../../features/commerce/selection';
import { detailId, productDetailPath } from '../../features/store-detail/productNavigation';
import { HeartIcon } from '../layout/HeartIcon';
import { PlusIcon } from '../layout/PlusIcon';
import { useSavedProducts } from '../../features/commerce/savedProducts';
import { storeById } from '../../data/catalog';

export function ProductCard({ product, onOpen, expanded = false, showBrand = false }: { product: Product; onOpen?: () => void; expanded?: boolean; showBrand?: boolean }) {
  const triedOn = useSavedProducts();
  const root = useRef<HTMLElement>(null);
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const { selection, feedback, chooseColor, chooseSize, add, sku } = useProductPurchase(product);
  const previewVariant = sku ?? product.variants.find(variant => variant.available && variant.color === selection.color) ?? product.variants.find(variant => variant.available);
  const wearing = triedOn.productIds.includes(product.id);
  const previewOnly = product.purchaseMode === 'preview';
  const image = product.images[0];
  const colors = [...new Map(product.variants.map((variant) => [variant.color, variant.colorHex])).entries()];
  const sizes = [...new Set(product.variants.map((variant) => variant.size))];
  const rememberStreet = () => {
    if (browsingStore.getSnapshot().pageType === 'home') browsingActions.saveStreetPosition();
  };
  const addToBag = () => {
    if (previewOnly) return;
    if (sku && add()) { setPurchaseOpen(false); return; }
    setPurchaseOpen(true);
    requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(selection.color ? '.size-options button:not(:disabled)' : '.color-option:not(:disabled)')?.focus());
  };
  return <article ref={root} id={product.id} className="product-preview product-card" data-product-id={product.id} data-show-brand={showBrand || undefined} data-added={Boolean(feedback)} data-purchase-open={purchaseOpen} aria-label={product.name}>
    <div className="product-image-area">
      {onOpen ? <button type="button" className="product-open-image" aria-label={`View ${product.name} details`} aria-expanded={expanded} aria-controls={detailId(product.id)} onClick={onOpen}><AssetImage src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></button>
        : <Link className="product-open-image" to={productDetailPath(product)} aria-label={`View ${product.name} details`} onClick={rememberStreet}><AssetImage src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></Link>}
      {product.avatarSlot && <button type="button" className="product-try-on" aria-label={`Try on ${product.name}`} aria-pressed={wearing} disabled={!previewVariant} title="Try it on" onClick={() => { if (previewVariant) tryOnActions.tryOn(product.id, previewVariant.skuId); }}><HeartIcon filled={wearing} /></button>}
      <div className="product-actions-band">
        {previewOnly ? <div className="quick-add preview-only-options">Preview only · specifications not captured</div> :
        <form className="quick-add" aria-label={`Choose color and size for ${product.name}, then press plus to add to bag.`} onClick={(event) => event.stopPropagation()} onSubmit={(event) => { event.preventDefault(); event.stopPropagation(); addToBag(); }}>
          <fieldset><legend className="sr-only">{product.optionLabel ?? 'Color'}: {selection.color || 'Choose an option'}</legend><div className={`color-options${product.optionLabel && product.optionLabel !== 'Color' ? ' item-options' : ''}`}>{colors.map(([color, hex]) => {
            const available = product.variants.some((variant) => variant.color === color && variant.available);
            return <button key={color} type="button" className="color-option" style={{ '--swatch-color': hex } as CSSProperties} aria-label={`${color}${available ? '' : ' — sold out'}`} aria-pressed={selection.color === color} disabled={!available} title={`${color}${available ? '' : ' — sold out'}`} onClick={() => chooseColor(color)}>{product.optionLabel && product.optionLabel !== 'Color' ? color : <span aria-hidden="true" />}</button>;
          })}</div></fieldset>
          <fieldset><legend className="sr-only">Choose a size</legend><div className="size-options">{sizes.map(size => {
            const available = sizeAvailable(product, selection.color, size);
            const label = available ? `${size} — select size` : `${size} — sold out`;
            return <button key={size} type="button" disabled={!available} aria-label={label} aria-pressed={selection.size === size} title={label} onClick={() => chooseSize(size)}>{size.replace(/\s*\(.*$/, '')}</button>;
          })}</div></fieldset>
          <span className={`quick-add-feedback${feedback ? ' is-visible' : ''}`} role="status" aria-live="polite">{feedback}</span>
        </form>}
      </div>
    </div>
    {showBrand && <p className="product-brand">{storeById[product.storeId].name}</p>}
    <button type="button" className="product-add" aria-label={`Add ${product.name} to bag`} disabled={previewOnly} title={previewOnly ? 'Specifications not captured — preview only' : sku ? 'Add to bag' : 'Choose color and size'} onClick={addToBag}><PlusIcon /></button>
    <div className="product-caption"><h3>{onOpen ? <button type="button" className="product-open-name" aria-expanded={expanded} aria-controls={detailId(product.id)} onClick={onOpen}>{product.name}</button> : <Link className="product-open-name" to={productDetailPath(product)} onClick={rememberStreet}>{product.name}</Link>}</h3><span>{formatProductPrice(product, sku)}</span></div>
  </article>;
}
