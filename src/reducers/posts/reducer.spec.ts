import { types } from "../../actions/types";
import postsReducer from "./reducer";

// Unit tests of the reducer alone: given a state and an action, it returns the expected next state.
describe("Posts reducer", () => {
  test("Should return default state", () => {
    const newState = postsReducer(undefined, { type: "@@INIT" });
    expect(newState).toEqual([]);
  });

  test("Should return new state if receiving type", () => {
    const posts = [
      { title: "Test 1", body: "Body 1" },
      { title: "Test 2", body: "Body 2" },
      { title: "Test 3", body: "Body 3" },
    ];

    const newState = postsReducer(undefined, {
      type: types.GET_POSTS,
      payload: posts,
    });

    expect(newState).toEqual(posts);
  });
});
