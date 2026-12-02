import { render, screen } from "@testing-library/react";
import Headline from "./index";

describe("Headline component", () => {
  // WITH PROPS
  describe("Has props", () => {
    beforeEach(() => {
      const props = {
        header: "Test header",
        desc: "Test description",
      };

      render(<Headline {...props} />);
    });

    test("Should render without errors", () => {
      expect(screen.getByTestId("headlineComponent")).toBeInTheDocument();
    });

    test("Should render a H1", () => {
      expect(screen.getByTestId("header")).toBeInTheDocument();
    });

    test("Should render a description", () => {
      expect(screen.getByTestId("desc")).toBeInTheDocument();
    });
  });

  // WITHOUT PROPS
  describe("Has no props", () => {
    beforeEach(() => {
      render(<Headline />);
    });

    test("Should not render", () => {
      expect(screen.queryByTestId("headlineComponent")).toBeNull();
    });
  });
});
