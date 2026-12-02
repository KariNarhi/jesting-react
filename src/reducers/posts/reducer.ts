import type { UnknownAction } from "redux";
import { types } from "../../actions/types";
import type { GetPostsAction, Post } from "../../actions/types";

// Redux data flow (3/6): REDUCER for the `posts` slice
// A pure function: (current state, action) => next state. It never mutates
// the state; it returns a new value, or the same state if the action is not
// one it handles.
const postsReducer = (
  state: Post[] = [], // initial state: no posts loaded yet
  action: UnknownAction
): Post[] => {
  switch (action.type) {
    case types.GET_POSTS:
      // Replace the whole list with the fetched posts.
      return (action as unknown as GetPostsAction).payload;

    default:
      // Unknown action: keep the current state.
      return state;
  }
};

export default postsReducer;
