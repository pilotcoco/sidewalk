import { mockPresenceSnapshots } from '../../data/mockVisitors';
import type { PresenceSnapshot } from '../../data/mockVisitors';

// A future service can implement this boundary without owning Avatar/Cart state.
export interface PresenceProvider { forStore(storeId: string): PresenceSnapshot | null }
export const mockPresenceProvider: PresenceProvider = {
  forStore(storeId) { return mockPresenceSnapshots[storeId] ?? null; },
};
