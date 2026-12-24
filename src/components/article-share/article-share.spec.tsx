import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ArticleShare } from "./article-share";

const article = {
  title: "Behaviour spec",
  url: "https://www.jimdrury.co.uk/blog/ai/behaviour-spec",
};

describe("ArticleShare", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders share actions for the article", () => {
    render(<ArticleShare title={article.title} url={article.url} />);

    expect(screen.getByText("SHARE POST")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Share on Twitter" }),
    ).toHaveAttribute(
      "href",
      "https://x.com/intent/tweet?url=https%3A%2F%2Fwww.jimdrury.co.uk%2Fblog%2Fai%2Fbehaviour-spec&text=Behaviour%20spec",
    );
    expect(
      screen.getByRole("link", { name: "Share on LinkedIn" }),
    ).toHaveAttribute(
      "href",
      "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.jimdrury.co.uk%2Fblog%2Fai%2Fbehaviour-spec",
    );
    expect(screen.getByRole("button", { name: "Share" })).toBeInTheDocument();
  });

  it("opens the device share card", async () => {
    const user = userEvent.setup();
    const share = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: share,
    });

    render(<ArticleShare title={article.title} url={article.url} />);

    await user.click(screen.getByRole("button", { name: "Share" }));

    expect(share).toHaveBeenCalledWith({
      title: article.title,
      url: article.url,
    });
  });

  it("copies the article url when the device share card is unavailable", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: undefined,
    });
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<ArticleShare title={article.title} url={article.url} />);

    await user.click(screen.getByRole("button", { name: "Share" }));

    expect(writeText).toHaveBeenCalledWith(article.url);
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });
});
