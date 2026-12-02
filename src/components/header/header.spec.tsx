import { render, screen } from "@testing-library/react";
import Header from "./index";

describe("Header component", () => {
  beforeEach(() => {
    render(<Header />);
  });

  test("Should render without errors ", () => {
    expect(screen.getByTestId("headerComponent")).toBeInTheDocument();
  });

  test("Should render a logo", () => {
    expect(screen.getByTestId("logoIMG")).toBeInTheDocument();
  });
});
