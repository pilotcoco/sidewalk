const outer = 'M20.3 4.8a5.3 5.3 0 0 0-7.5 0l-.8.8-.8-.8a5.3 5.3 0 0 0-7.5 7.5L12 20l8.3-7.7a5.3 5.3 0 0 0 0-7.5Z';

export function HeartIcon({ filled = false }: { filled?: boolean }) {
  return <svg viewBox="0 -0.38 24 24" width="23" height="23" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={outer} /></svg>;
}
