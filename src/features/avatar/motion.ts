export type WalkDirection = 'up' | 'down';
export function scrollDirection(previous: number, current: number): WalkDirection | null {
  const delta = current - previous;
  return Math.abs(delta) < .5 ? null : delta > 0 ? 'down' : 'up';
}

// Walk from the top to the bottom of the right-hand lane over the whole page,
// without resetting at each store or leaving the available viewport space.
export function walkOffsetForProgress(scrollY: number, start: number, end: number, travel: number) {
  if (end <= start || travel <= 0) return 0;
  const progress = Math.max(0, Math.min(1, (scrollY - start) / (end - start)));
  return progress * travel;
}
export const WALK_IDLE_DELAY = 280;

// Once the footer crowd reaches the user, both share a foot line. The limit
// may become negative as the footer scrolls upward; clamping it to zero would
// let the user drift below the designers again at the bottom of the page.
export function limitWalkAtFooter(offset: number, baseFeet: number, footerFeet: number) {
  return Math.min(offset, footerFeet - baseFeet);
}
