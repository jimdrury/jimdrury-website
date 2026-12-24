import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HeaderNavLinks } from "./header-nav-links";

vi.mock("next/navigation", () => ({
  usePathname: () => "/blog",
}));

describe("HeaderNavLinks", () => {
  it("renders primary nav links and the X profile icon", () => {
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
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      "/contact",
    );
    expect(
      screen.getByRole("link", { name: "X (@jim_drury)" }),
    ).toHaveAttribute("href", "https://x.com/jim_drury");
  });
});
