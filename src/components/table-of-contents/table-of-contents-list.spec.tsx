import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TableOfContentsList } from "./table-of-contents-list";

const headings = [
  { id: "getting-started", level: "h2" as const, text: "Getting Started" },
  { id: "next-steps", level: "h2" as const, text: "Next Steps" },
];

describe("TableOfContentsList", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders numbered heading links", () => {
    render(<TableOfContentsList headings={headings} />);

    expect(
      screen.getByRole("link", { name: /Getting Started/ }),
    ).toHaveAttribute("href", "#getting-started");
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("02")).toBeInTheDocument();
  });

  it("marks the heading that has scrolled past the offset as current", () => {
    vi.spyOn(document, "getElementById").mockImplementation((id) => {
      return {
        getBoundingClientRect: () => ({
          top: id === "getting-started" ? -20 : 240,
        }),
      } as HTMLElement;
    });

    render(<TableOfContentsList headings={headings} />);

    expect(
      screen.getByRole("link", { name: /Getting Started/ }),
    ).toHaveAttribute("aria-current", "location");
    expect(
      screen.getByRole("link", { name: /Next Steps/ }),
    ).not.toHaveAttribute("aria-current");
  });
});
