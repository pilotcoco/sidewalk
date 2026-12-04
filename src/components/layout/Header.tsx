import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cartCount, cartStore } from '../../state/cart/cart';
import { useSavedProducts } from '../../features/commerce/savedProducts';
import { useStore } from '../../state/store';
import { browsingActions } from '../../state/browsing/browsing';
import { stores } from '../../data/catalog';
import { categories } from '../../data/categories';
import { ShoppingIcon } from './ShoppingIcon';

import { ShoppingDrawer } from '../../features/commerce/ShoppingDrawer';
import type { ShoppingPanel } from '../../features/commerce/ShoppingDrawer';
export function Header() {
  const cart = useStore(cartStore);
  const wishlist = useSavedProducts();
  const location = useLocation();
  const categoryMenu = useRef<HTMLDivElement>(null);
  const designerMenu = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<ShoppingPanel | null>(null);
  const openPanel = (next: ShoppingPanel) => setPanel(next);
  const rememberStreet = () => { if (location.pathname === '/') browsingActions.saveStreetPosition(); };

  return <>
    <header className="global-header">
      <div className="announcement">Free 30-day returns · Free shipping on your first order</div>
      <div className="main-navigation">
        <Link to="/" state={{ resetStreet: true }} className="wordmark" aria-label="Sidewalk home" onClick={() => {
          browsingActions.resetStreetPosition();
          if (location.pathname === '/') window.scrollTo({ top: 0, behavior: 'instant' });
        }}>Sidewalk</Link>
        <nav className="browse-navigation" aria-label="Browse">
          <button popoverTarget="category-menu">Walk by category<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="m1 1 4 4 4-4" stroke="currentColor" /></svg></button>
          <button popoverTarget="designer-menu">Walk by designer<svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true"><path d="m1 1 4 4 4-4" stroke="currentColor" /></svg></button>
        </nav>
        <nav className="shopping-navigation" aria-label="Shopping">
          <button className="shopping-icon" aria-label={`Wishlist${wishlist.productIds.length ? ` (${wishlist.productIds.length})` : ''}`} title="Wishlist" onClick={() => openPanel('Wishlist')}><ShoppingIcon kind="wishlist" />{wishlist.productIds.length > 0 && <span className="icon-count" aria-hidden="true">{wishlist.productIds.length}</span>}</button>
          <button className="shopping-icon" aria-label="Account" title="Account" onClick={() => openPanel('Account')}><ShoppingIcon kind="account" /></button>
          <button className="shopping-icon" aria-label={`Bag (${cartCount(cart)})`} title="Shopping bag" onClick={() => openPanel('Bag')}><ShoppingIcon kind="bag" />{cartCount(cart) > 0 && <span className="icon-count" aria-hidden="true">{cartCount(cart)}</span>}</button>
        </nav>
      </div>
      <div ref={categoryMenu} id="category-menu" className="browse-popover category-popover" popover="auto">
        <p className="eyebrow">Walk by category</p>
        {categories.map(category => <Link key={category.id} to={`/categories/${category.id}`} onClick={() => { rememberStreet(); categoryMenu.current?.hidePopover(); }}>{category.label}</Link>)}
      </div>
      <div ref={designerMenu} id="designer-menu" className="browse-popover designer-popover" popover="auto"><p className="eyebrow">Walk by designer</p><nav aria-label="Designer stores">{stores.map(store => <Link key={store.id} to={`/stores/${store.slug}`} onClick={() => { rememberStreet(); designerMenu.current?.hidePopover(); }}>{store.name}<small>{store.designerName}</small></Link>)}</nav></div>
    </header>
    <ShoppingDrawer panel={panel} onClose={() => setPanel(null)} />
  </>;
}
