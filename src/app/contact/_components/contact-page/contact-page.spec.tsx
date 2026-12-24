import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactPage } from "./contact-page";

describe("ContactPage", () => {
  it("lists only social and GitHub profiles", () => {
    render(<ContactPage />);

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/jimdrury",
    );
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jimdrury",
    );
    expect(screen.getByRole("link", { name: "Twitter" })).toHaveAttribute(
      "href",
      "https://x.com/jim_drury",
    );
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@jim_drury",
    );
    expect(screen.queryByRole("link", { name: /@/ })).toBeNull();
    expect(document.body.textContent).not.toMatch(/mailto:|@jimdrury\.co\.uk/);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
    expect(
      screen.getByText(/If you're organising a conference/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "What I'm happy to hear about" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/It's still Twitter, by the way/),
    ).toBeInTheDocument();
    expect((document.body.textContent ?? "").length).toBeGreaterThanOrEqual(
      500,
    );
  });
});
