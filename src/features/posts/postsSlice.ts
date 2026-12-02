import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Redux data flow (1/4): SLICE + ASYNC THUNK
// A slice bundles a piece of state with its reducer. Redux Toolkit generates the
// action types and action creators for us (no string constants or switch statements).

// Shape of one post in the store.
export interface Post {
  id?: number;
  userId?: number;
  title: string;
  body: string;
}

// createAsyncThunk wraps an async request and dispatches
// `posts/fetchPosts/pending`, then `fulfilled` (payload = returned value) or `rejected`.
// The returned promise never throws, so errors are swallowed unless a reducer handles `rejected`.
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );
  return res.data;
});

const initialState: Post[] = []; // no posts loaded yet

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Replace the whole list with the fetched posts. `rejected` is intentionally
    // not handled: the state stays as it was when the request fails.
    builder.addCase(fetchPosts.fulfilled, (_state, action) => action.payload);
  },
});

export default postsSlice.reducer;
