import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SummaryTrioBlok } from "./SummaryTrioBlok";

describe("SummaryTrioBlok", () => {
  it("splits multiline fields into summary columns", () => {
    render(
      <SummaryTrioBlok
        blok={{
          _uid: "summary-1",
          component: "summary_trio",
          recognition: "Storyblok MVP\n\nAward winner",
          speaking: "MACH X",
          career: "Virgin Media O2",
        }}
      />,
    );

    expect(screen.getByText("Storyblok MVP")).toBeInTheDocument();
    expect(screen.getByText("Award winner")).toBeInTheDocument();
    expect(screen.getByText("MACH X")).toBeInTheDocument();
    expect(screen.getByText("Virgin Media O2")).toBeInTheDocument();
  });

  it("returns null when every column is empty", () => {
    const { container } = render(
      <SummaryTrioBlok
        blok={{
          _uid: "summary-1",
          component: "summary_trio",
        }}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
