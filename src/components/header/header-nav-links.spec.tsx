import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeaderNavLinks } from "./header-nav-links";

vi.mock("next/navigation", () => ({
  usePathname: () => "/blog",
}));

describe("HeaderNavLinks", () => {
  it("renders primary nav links and the Twitter profile icon", () => {
    render(
      <ul>
        <HeaderNavLinks />
      </ul>,
    );

    expect(screen.getByRole("link", { name: "Blog" })).toHaveAttribute(
      "href",
      "/blog",
    );
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(
      screen.queryByRole("link", { name: "Contact" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Twitter (@jim_drury)" }),
    ).toHaveAttribute("href", "https://x.com/jim_drury");
  });
});
