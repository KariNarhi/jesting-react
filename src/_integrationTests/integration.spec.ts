import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { testStore } from "../../utils";
import { fetchPosts } from "../features/posts/postsSlice";

// Integration test of the whole flow: dispatch thunk -> (mocked) HTTP -> action -> reducer -> store state.
describe("fetchPosts action", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(axios);
  });

  afterEach(() => {
    mock.restore();
  });

  test("Store is updated correctly", async () => {
    const expectedState = [
      {
        title: "example title 1",
        body: "text 1",
      },
      {
        title: "example title 2",
        body: "text 2",
      },
      {
        title: "example title 3",
        body: "text 3",
      },
    ];

    // Fake the server response, so no real network request is made.
    mock.onGet(/posts/).reply(200, expectedState);

    const store = testStore();

    await store.dispatch(fetchPosts());

    expect(store.getState().posts).toEqual(expectedState);
  });

  test("Store is unchanged when the request fails", async () => {
    mock.onGet(/posts/).reply(500);

    const store = testStore();

    await store.dispatch(fetchPosts());

    expect(store.getState().posts).toEqual([]);
  });
});
