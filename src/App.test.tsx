import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import App from "./App";
import { testStore } from "../utils";

const setup = (initialState = {}) => {
  const store = testStore(initialState);
  return render(
    <Provider store={store}>
      <App />
    </Provider>
  );
};

describe("App component", () => {
  beforeEach(() => {
    setup({
      posts: [
        { title: "test title 1", body: "test body 1" },
        { title: "test title 2", body: "test body 2" },
        { title: "test title 3", body: "test body 3" },
      ],
    });
  });

  test("Should render without errors", () => {
    expect(screen.getByTestId("appComponent")).toBeInTheDocument();
  });

  test("Should render a list item for each post in state", () => {
    expect(screen.getAllByTestId("listItemComponent")).toHaveLength(3);
  });
});
