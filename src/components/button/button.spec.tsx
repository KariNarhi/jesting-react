import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Mock } from "vitest";
import SharedButton from "./index";

describe("SharedButton component", () => {
  // SHOULD RENDER WITHOUT ERRORS
  describe("Rendering", () => {
    let mockFunc: Mock<() => void>;
    beforeEach(() => {
      mockFunc = vi.fn<() => void>();
      const props = {
        buttonText: "example",
        emitEvent: mockFunc,
      };
      render(<SharedButton {...props} />);
    });

    test("Should render without errors ", () => {
      expect(screen.getByTestId("buttonComponent")).toBeInTheDocument();
    });

    test("Should emit callback on click event", async () => {
      await userEvent.click(screen.getByTestId("buttonComponent"));
      expect(mockFunc).toHaveBeenCalledTimes(1);
    });
  });
});
