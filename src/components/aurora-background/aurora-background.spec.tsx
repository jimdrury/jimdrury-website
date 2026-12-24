import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AuroraBackground } from "./aurora-background";

describe("AuroraBackground", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("uses the dark indigo fallback behind the hero canvas", () => {
    const { container } = render(<AuroraBackground variant="hero" />);
    const fallback = container.firstElementChild;

    expect(fallback).toHaveStyle({ backgroundColor: "#000f1b" });
    expect(container.querySelector("canvas")).toHaveStyle({
      backgroundColor: "#000f1b",
      opacity: "0",
    });
  });

  it("keeps the offscreen observer connected until unmount", () => {
    const observe = vi.fn();
    const disconnect = vi.fn();

    class MockIntersectionObserver {
      observe = observe;
      disconnect = disconnect;
      unobserve = vi.fn();
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

    const { unmount } = render(<AuroraBackground variant="hero" />);

    expect(observe).toHaveBeenCalled();
    expect(disconnect).not.toHaveBeenCalled();

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });

  it("listens for viewport breakpoint changes", () => {
    const addEventListener = vi.fn();
    const removeEventListener = vi.fn();

    vi.spyOn(window, "matchMedia").mockImplementation((query) => {
      return {
        matches: false,
        media: query,
        onchange: null,
        addEventListener,
        removeEventListener,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      } as unknown as MediaQueryList;
    });

    const { unmount } = render(<AuroraBackground variant="hero" />);

    expect(window.matchMedia).toHaveBeenCalledWith("(max-width: 767px)");
    expect(addEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function),
    );

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith(
      "change",
      expect.any(Function),
    );
  });
});
