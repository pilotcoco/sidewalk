import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
const key = 'sidewalk.marketplace.try-on-tip-seen.v1';
let shown = false;
export const TRY_ON_TIP_DURATION = 4_000;
export const TRY_ON_TIP_FADE_DURATION = 300;

export function useTryOnTip(street: boolean, walker: RefObject<HTMLDivElement | null>) {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const dismiss = () => setVisible(false);
  useEffect(() => {
    if (!street) return;
    const arrive = () => {
      if (shown) return;
      try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch { /* In-memory fallback when session storage is blocked. */ }
      shown = true;
      setFading(false);
      setVisible(true);
    };
    window.addEventListener('sidewalk:avatar-arrived', arrive);
    if (walker.current?.getAttribute('aria-hidden') === 'false') arrive();
    return () => { window.removeEventListener('sidewalk:avatar-arrived', arrive); };
  }, [street, walker]);
  useEffect(() => {
    if (!visible) return;
    const fade = setTimeout(() => setFading(true), TRY_ON_TIP_DURATION);
    const remove = setTimeout(() => setVisible(false), TRY_ON_TIP_DURATION + TRY_ON_TIP_FADE_DURATION);
    return () => { clearTimeout(fade); clearTimeout(remove); };
  }, [visible]);
  return { visible, fading, dismiss };
}
