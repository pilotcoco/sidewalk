export function nextCollectionIndex(progress: number, direction: -1 | 1, count: number) {
  if (count <= 1) return 0;
  return Math.max(0, Math.min(count - 1, Math.round(progress * (count - 1)) + direction));
}
