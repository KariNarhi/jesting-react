import { combineReducers, configureStore } from "@reduxjs/toolkit";
import postsReducer from "./features/posts/postsSlice";

// Redux data flow (2/4): ROOT REDUCER
// Each key is a slice of state managed by its own reducer: { posts: Post[] }.
const rootReducer = combineReducers({
  posts: postsReducer,
});

// The state type is derived from the reducers, so it never drifts from the code.
export type RootState = ReturnType<typeof rootReducer>;

// Redux data flow (3/4): STORE
// configureStore sets up thunk middleware and Redux DevTools by default.
// A factory so tests can build a fresh store (optionally preloaded) with the same config as the app.
export const setupStore = (preloadedState?: Partial<RootState>) =>
  configureStore({ reducer: rootReducer, preloadedState });

// The app-wide store instance, provided to React in src/index.tsx.
export const store = setupStore();

export type AppStore = ReturnType<typeof setupStore>;
// `dispatch` type that also accepts thunks.
export type AppDispatch = AppStore["dispatch"];
