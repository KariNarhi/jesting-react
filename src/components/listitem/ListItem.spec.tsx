import { render, screen } from "@testing-library/react";
import ListItem from "./index";

describe("ListItem component", () => {
  // SHOULD RENDER WITHOUT ERRORS
  describe("Renders", () => {
    beforeEach(() => {
      const props = {
        title: "example 1",
        desc: "example 2",
      };
      render(<ListItem {...props} />);
    });

    test("Should render without errors ", () => {
      expect(screen.getByTestId("listItemComponent")).toBeInTheDocument();
    });

    test("Should render a title ", () => {
      expect(screen.getByTestId("componentTitle")).toBeInTheDocument();
    });
    test("Should render a description ", () => {
      expect(screen.getByTestId("componentDesc")).toBeInTheDocument();
    });
  });

  describe("Should not render", () => {
    beforeEach(() => {
      const props = {
        desc: "example 2",
      };
      render(<ListItem {...props} />);
    });

    test("Component does not render", () => {
      expect(screen.queryByTestId("listItemComponent")).toBeNull();
    });
  });
});
