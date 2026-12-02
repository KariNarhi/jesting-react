import Header from "./components/header";
import Headline from "./components/headline";
import SharedButton from "./components/button";
import ListItem from "./components/listitem";
import { fetchPosts } from "./features/posts/postsSlice";
import { useAppDispatch, useAppSelector } from "./hooks";
import type { Person } from "./components/headline";
import "./app.scss";

const tempArr: Person[] = [
  {
    fName: "John",
    lName: "Doe",
    email: "john@doe.com",
    age: 25,
    onlineStatus: true,
  },
];

// Flow on click: button -> dispatch(fetchPosts()) -> thunk fetches -> dispatches
// GET_POSTS -> reducer updates `posts` -> useAppSelector re-renders this component.
const App = () => {
  // Subscribe to the `posts` slice of the store.
  const posts = useAppSelector((state) => state.posts);
  // Used to send actions (and thunks) to the store.
  const dispatch = useAppDispatch();

  const fetch = () => {
    // Start the thunk; the store is updated when the request finishes.
    void dispatch(fetchPosts());
  };

  const configButton = {
    buttonText: "Get posts",
    emitEvent: fetch,
  };

  return (
    <div className="App" data-test="appComponent">
      <Header />
      <section className="main">
        <Headline
          header="Posts"
          desc={posts.length === 0 ? "Click the button to render posts!" : ""}
          tempArr={tempArr}
        />
        {/* The UI is a function of the store state: empty -> button, loaded -> list. */}
        {posts.length === 0 && <SharedButton {...configButton} />}
        {posts.length > 0 && (
          <div className="post-grid">
            {posts.map((post, index) => {
              const { title, body } = post;
              const configListItem = {
                title,
                desc: body,
              };
              return <ListItem key={index} {...configListItem} />;
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default App;
