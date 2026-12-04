import { AssetImage } from '../../components/media/AssetImage';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { findVariant, productById, storeById } from '../../data/catalog';
import type { Product } from '../../types/catalog';
import { cartCount, cartStore, cartTotals } from '../../state/cart/cart';
import type { CartLine } from '../../state/cart/cart';
import { commerceActions } from '../../state/commerce/commerce';
import { browsingActions, browsingStore } from '../../state/browsing/browsing';
import { savedProductActions, useSavedProducts } from '../../features/commerce/savedProducts';
import { useStore } from '../../state/store';
import { formatPrice, formatProductPrice } from '../../utils/format';
import { productDetailPath } from '../store-detail/productNavigation';
import { PlusIcon } from '../../components/layout/PlusIcon';

export type ShoppingPanel = 'Wishlist' | 'Account' | 'Bag';

function PieceLink({ product, onClose, children, className }: { product: Product; onClose: () => void; children: ReactNode; className?: string }) {
  return <Link className={className} to={productDetailPath(product)} onClick={() => {
    if (browsingStore.getSnapshot().pageType === 'home') browsingActions.saveStreetPosition();
    onClose();
  }}>{children}</Link>;
}

function BagItem({ line, onClose }: { line: CartLine; onClose: () => void }) {
  const product = productById[line.productId];
  const variant = findVariant(line.productId, line.skuId)!;
  const [quantity, setQuantity] = useState(String(line.quantity));
  const [error, setError] = useState('');
  useEffect(() => { setQuantity(String(line.quantity)); setError(''); }, [line.quantity]);
  const commitQuantity = () => {
    const next = Number(quantity);
    if (!quantity.trim() || next < 1 || !commerceActions.updateQuantity(line.skuId, next)) {
      setQuantity(String(line.quantity));
      setError('Enter a whole number of 1 or more.');
    } else setError('');
  };
  return <li className="drawer-piece" data-bag-sku={line.skuId}>
    <PieceLink product={product} onClose={onClose} className="drawer-piece-image"><AssetImage src={product.images[0].src} alt={product.images[0].alt} width={90} height={115} /></PieceLink>
    <div className="drawer-piece-information"><p className="drawer-brand">{storeById[product.storeId].name}</p><PieceLink product={product} onClose={onClose} className="drawer-piece-name">{product.name}</PieceLink><p className="drawer-variant">{variant.color} / {variant.size}</p><p className="drawer-line-price">{formatPrice(line.unitPrice * line.quantity, product.currency)}</p>
      {!variant.available && <p className="drawer-unavailable">Currently unavailable</p>}
      <div className="drawer-piece-actions"><div className="quantity-control" role="group" aria-label={`Quantity for ${product.name}, ${variant.color}, ${variant.size}`}>
        <button type="button" aria-label="Decrease quantity" disabled={line.quantity <= 1} onClick={() => commerceActions.updateQuantity(line.skuId, line.quantity - 1)}>−</button>
        <input aria-label="Quantity" type="number" min="1" step="1" inputMode="numeric" value={quantity} aria-invalid={Boolean(error)} onChange={(event) => setQuantity(event.target.value)} onBlur={commitQuantity} onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur(); }} />
        <button type="button" aria-label="Increase quantity" disabled={!variant.available || !Number.isSafeInteger(line.quantity + 1)} onClick={() => commerceActions.updateQuantity(line.skuId, line.quantity + 1)}><PlusIcon size={16} /></button>
      </div><button type="button" className="drawer-remove" onClick={() => commerceActions.remove(line.skuId)}>Remove</button></div>
      {error && <p className="quantity-error" role="alert">{error}</p>}
    </div>
  </li>;
}

function SavedItem({ product, onClose }: { product: Product; onClose: () => void }) {
  return <li className="drawer-piece" data-saved-product={product.id}>
    <PieceLink product={product} onClose={onClose} className="drawer-piece-image"><AssetImage src={product.images[0].src} alt={product.images[0].alt} width={90} height={115} /></PieceLink>
    <div className="drawer-piece-information"><p className="drawer-brand">{storeById[product.storeId].name}</p><PieceLink product={product} onClose={onClose} className="drawer-piece-name">{product.name}</PieceLink><p className="drawer-line-price">{formatProductPrice(product)}</p><div className="saved-piece-actions"><PieceLink product={product} onClose={onClose}>Choose options</PieceLink><button type="button" className="drawer-remove" onClick={() => savedProductActions.toggle(product.id)}>Remove</button></div></div>
  </li>;
}

export function ShoppingDrawer({ panel, onClose }: { panel: ShoppingPanel | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const cart = useStore(cartStore);
  const wishlist = useSavedProducts();
  useLayoutEffect(() => {
    const node = dialog.current;
    if (!node || !panel) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    if (!node.open) node.showModal();
    return () => { if (node.open) node.close(); document.documentElement.style.overflow = previousOverflow; };
  }, [panel]);
  useLayoutEffect(() => {
    const node = dialog.current;
    if (panel && node?.open && !node.contains(document.activeElement)) node.querySelector<HTMLElement>('.drawer-close')?.focus({ preventScroll: true });
  }, [panel, cart.lines.length, wishlist.productIds.length]);
  return <dialog ref={dialog} className="shopping-drawer" aria-labelledby="shopping-panel-title" onClose={() => { if (!dialog.current?.open) onClose(); }} onCancel={(event) => { event.preventDefault(); onClose(); }} onKeyDown={(event) => {
    if (event.key !== 'Tab') return;
    const targets = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])')).filter(node => node.getClientRects().length > 0);
    const first = targets[0];
    const last = targets[targets.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus({ preventScroll: true }); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus({ preventScroll: true }); }
  }} onClick={(event) => {
    if (event.target !== dialog.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose();
  }}>
    <div className="drawer-heading"><h2 id="shopping-panel-title">{panel}{panel === 'Bag' && <span aria-live="polite"> ({cartCount(cart)})</span>}{panel === 'Wishlist' && <span> ({wishlist.productIds.length})</span>}</h2><button type="button" className="drawer-close" aria-label={`Close ${panel ?? 'shopping panel'}`} autoFocus onClick={onClose}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button></div>
    <div className="drawer-content">
      {panel === 'Account' && <div className="drawer-empty"><h3>A little space for your style.</h3><p>You’re exploring the Sidewalk demo. No sign-in is required.</p></div>}
      {panel === 'Bag' && (cart.lines.length ? <ul className="drawer-pieces">{cart.lines.map(line => <BagItem key={line.skuId} line={line} onClose={onClose} />)}</ul> : <div className="drawer-empty"><h3>Your bag is empty.</h3><p>Go where your taste takes you.</p><button type="button" className="drawer-continue" onClick={onClose}>Continue exploring</button></div>)}
      {panel === 'Wishlist' && (wishlist.productIds.length ? <ul className="drawer-pieces">{wishlist.productIds.map(id => <SavedItem key={id} product={productById[id]} onClose={onClose} />)}</ul> : <div className="drawer-empty"><h3>Keep the pieces you love.</h3><p>Tap the heart on any piece to save it here.</p><button type="button" className="drawer-continue" onClick={onClose}>Continue exploring</button></div>)}
    </div>
    {panel === 'Bag' && cart.lines.length > 0 && <footer className="drawer-footer"><div aria-live="polite">{Object.entries(cartTotals(cart)).map(([currency, total]) => <div key={currency} className="drawer-subtotal"><span>Subtotal · {currency}</span><strong>{formatPrice(total!, currency as Product['currency'])}</strong></div>)}</div><p>Source currencies retained. Checkout is unavailable in this demo.</p><button type="button" className="drawer-continue" onClick={onClose}>Continue exploring</button></footer>}
  </dialog>;
}
