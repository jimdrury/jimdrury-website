import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatItemBlok } from "./StatItemBlok";

describe("StatItemBlok", () => {
  it("renders the figure and label", () => {
    render(
      <StatItemBlok
        blok={{
          _uid: "stat-1",
          component: "stat_item",
          value: "4,000+",
          label: "engineers reached",
        }}
      />,
    );

    expect(screen.getByText("4,000+")).toBeInTheDocument();
    expect(screen.getByText("engineers reached")).toBeInTheDocument();
  });

  it("returns null when the figure is missing", () => {
    const { container } = render(
      <StatItemBlok
        blok={{
          _uid: "stat-1",
          component: "stat_item",
          label: "engineers reached",
        }}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
