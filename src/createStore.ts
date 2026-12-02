import {
  legacy_createStore as createStore,
  applyMiddleware,
  compose,
} from "redux";
import type { UnknownAction } from "redux";
import { thunk } from "redux-thunk";
import type { ThunkDispatch } from "redux-thunk";
import RootReducer from "./reducers";
import type { RootState } from "./reducers";

// Redux data flow (5/6): STORE
// The single store holds the whole state tree. Calling store.dispatch(action)
// runs the reducers to compute the new state and then notifies subscribers
// (the components that use useAppSelector), which re-render if their data changed.

// `dispatch` type that also accepts thunks (functions), not only plain actions.
export type AppDispatch = ThunkDispatch<RootState, unknown, UnknownAction>;

// Middleware sits between dispatch and the reducers. thunk lets us dispatch
// functions. Exported so tests can build a store configured the same way.
export const middleware = [thunk];

// Use the Redux DevTools browser extension when it is installed.
const composeEnhancers =
  (typeof window !== "undefined" &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

// The app-wide store instance, provided to React in src/index.tsx.
export const store = createStore(
  RootReducer,
  composeEnhancers(applyMiddleware(...middleware))
);
