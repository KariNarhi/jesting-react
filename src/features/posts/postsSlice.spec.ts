import postsReducer, { fetchPosts } from "./postsSlice";

// Unit tests of the reducer alone: given a state and an action, it returns the expected next state.
describe("Posts reducer", () => {
  const posts = [
    { title: "Test 1", body: "Body 1" },
    { title: "Test 2", body: "Body 2" },
    { title: "Test 3", body: "Body 3" },
  ];

  test("Should return default state", () => {
    const newState = postsReducer(undefined, { type: "@@INIT" });
    expect(newState).toEqual([]);
  });

  test("Should return new state when fetchPosts is fulfilled", () => {
    const newState = postsReducer(
      undefined,
      fetchPosts.fulfilled(posts, "requestId")
    );

    expect(newState).toEqual(posts);
  });

  test("Should keep the state when fetchPosts is rejected", () => {
    const newState = postsReducer(
      posts,
      fetchPosts.rejected(new Error("fail"), "requestId")
    );

    expect(newState).toEqual(posts);
  });
});
