import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialImageCard } from "./social-image-card";

describe("SocialImageCard", () => {
  it("renders only the title and site label", () => {
    render(<SocialImageCard title="Projects" />);

    expect(screen.getByText("Projects")).toBeTruthy();
    expect(screen.getByText("jimdrury.co.uk")).toBeTruthy();
    expect(screen.queryByText(/Head of Platform Innovation/)).toBeNull();
    expect(screen.queryByText("Article")).toBeNull();
    expect(screen.queryByText(/Read the full article/)).toBeNull();
  });
});
