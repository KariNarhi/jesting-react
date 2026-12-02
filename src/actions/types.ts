// Redux data flow (1/6): ACTION TYPES
// Every action carries a `type` string that reducers match on. `as const`
// keeps the literal type ("GET_POSTS" instead of string) for type narrowing.
export const types = {
  GET_POSTS: "GET_POSTS",
} as const;

// Shape of one post in the store.
export interface Post {
  id?: number;
  userId?: number;
  title: string;
  body: string;
}

// The plain action object that is dispatched once the posts have loaded.
export interface GetPostsAction {
  type: typeof types.GET_POSTS;
  payload: Post[];
}
