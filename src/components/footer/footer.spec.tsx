import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("renders site footer with social and legal links", () => {
    render(<SiteFooter currentYear={2026} />);

    expect(screen.getByText("© 2026 Jim Drury")).toBeInTheDocument();
    expect(
      screen.getByText("Speaker, Creator, Strategist & Technologist."),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jimdrury",
    );
    expect(
      screen.getByRole("link", { name: "Twitter (@jim_drury)" }),
    ).toHaveAttribute("href", "https://x.com/jim_drury");
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/jimdrury",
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
      screen.getByRole("link", { name: "Privacy Policy" }),
    ).toHaveAttribute("href", "/legal/privacy-policy");
    expect(
      screen.queryByRole("link", { name: "YouTube" }),
    ).not.toBeInTheDocument();
  });

  it("renders a YouTube social link when one is provided", () => {
    render(
      <SiteFooter
        currentYear={2026}
        socialLinks={[
          {
            href: "https://www.youtube.com/@jim_drury",
            label: "YouTube",
            network: "youtube",
          },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@jim_drury",
    );
  });

  it("constrains footer content to the standard max container", () => {
    const { container } = render(<SiteFooter currentYear={2026} />);
    const footer = container.querySelector("footer");

    expect(footer).not.toHaveClass("max-w-[1440px]");
    expect(footer?.querySelector(".max-w-\\[1440px\\]")).not.toBeNull();
    expect(footer?.querySelector(".mx-auto")).not.toBeNull();
  });
});
