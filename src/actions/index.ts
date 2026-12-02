import { types } from "./types";
import type { GetPostsAction, Post } from "./types";
import type { ThunkAction } from "redux-thunk";
import type { RootState } from "../reducers";
import axios from "axios";

// Redux data flow (2/6): THUNK ACTION CREATOR
// A normal action creator returns an action object. This one returns a
// function (a "thunk"), which redux-thunk intercepts and calls with `dispatch`,
// so we can do async work (the HTTP request) before dispatching a real action.
export const fetchPosts =
  (): ThunkAction<Promise<void>, RootState, unknown, GetPostsAction> =>
  async (dispatch) => {
    await axios
      .get<Post[]>("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then((res) => {
        // Request succeeded: dispatch a plain action; the reducer stores the payload.
        dispatch({
          type: types.GET_POSTS,
          payload: res.data,
        });
      })
      .catch(() => {
        // Errors are intentionally ignored: nothing is dispatched, so the state stays as it was.
      });
  };
