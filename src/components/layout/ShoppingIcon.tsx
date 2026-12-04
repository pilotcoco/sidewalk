export function ShoppingIcon({ kind }: { kind: 'wishlist' | 'account' | 'bag' }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'wishlist' ? <path d="M20.3 4.8a5.3 5.3 0 0 0-7.5 0l-.8.8-.8-.8a5.3 5.3 0 0 0-7.5 7.5L12 20l8.3-7.7a5.3 5.3 0 0 0 0-7.5Z" />
      : kind === 'account' ? <><circle cx="12" cy="7.3" r="3.6" /><path d="M4.8 21v-2.2a7.2 7.2 0 0 1 14.4 0V21" /></>
        : <><path d="M5 7.5h14l1.2 13H3.8l1.2-13Z" /><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2" /></>}
  </svg>;
}
