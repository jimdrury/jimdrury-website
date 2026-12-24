import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArticleEndCta } from "./article-end-cta";

describe("ArticleEndCta", () => {
  it("invites speaking through the contact page and labels Twitter", () => {
    render(<ArticleEndCta />);

    expect(
      screen.getByText(/Got a conference, meetup or workshop/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Invite me to speak" }),
    ).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: "Twitter" })).toHaveAttribute(
      "href",
      "https://x.com/jim_drury",
    );
    expect(screen.queryByRole("link", { name: "X" })).toBeNull();
  });
});
