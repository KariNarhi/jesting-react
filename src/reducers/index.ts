import { combineReducers } from "redux";
import postsReducer from "./posts/reducer";

// Redux data flow (4/6): ROOT REDUCER
// combineReducers builds the state tree: each key is a slice of state and is
// managed by its own reducer. The state looks like { posts: Post[] }.
const rootReducer = combineReducers({
  posts: postsReducer,
});

// The state type is derived from the reducers, so it never drifts from the code.
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
