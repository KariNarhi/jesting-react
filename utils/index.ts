import { setupStore } from "../src/store";
import type { RootState } from "../src/store";

// Builds a fresh, real store for each test (same reducers and middleware as the app),
// optionally preloaded with state, so tests never share state with each other.
export const testStore = (initialState?: Partial<RootState>) =>
  setupStore(initialState);
