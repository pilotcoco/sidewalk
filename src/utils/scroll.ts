export function motionPreference(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}
export function headerHeight() {
  return document.querySelector<HTMLElement>('.global-header')?.getBoundingClientRect().height ?? 100;
}
export function goToStore(storeId: string) {
  const section = document.getElementById(storeId);
  if (section) window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - headerHeight(), behavior: motionPreference() });
}
