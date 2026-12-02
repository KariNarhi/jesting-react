import { applyMiddleware, legacy_createStore as createStore } from "redux";
import type { Store } from "redux";
import RootReducer from "../src/reducers";
import type { RootState } from "../src/reducers";
import { middleware } from "../src/createStore";
import type { AppDispatch } from "../src/createStore";

// Builds a fresh, real store for each test (same reducers and middleware as the app),
// optionally preloaded with state, so tests never share state with each other.
export const testStore = (
  initialState?: Partial<RootState>
): Store<RootState> & { dispatch: AppDispatch } => {
  return createStore(
    RootReducer,
    initialState as RootState | undefined,
    applyMiddleware(...middleware)
  );
};
