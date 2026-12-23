import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SummaryTrio } from "./summary-trio";

describe("SummaryTrio", () => {
  it("renders recognition, speaking, and career columns", () => {
    render(
      <SummaryTrio
        recognition={["Storyblok MVP Changemaker (2026)"]}
        speaking={["MACH X Amsterdam (2026)"]}
        career={["Virgin Media O2 (2022–present)"]}
      />,
    );

    expect(screen.getByText("ON STAGE, AWARDS & CAREER")).toBeInTheDocument();
    expect(screen.getByText("RECOGNITION")).toBeInTheDocument();
    expect(
      screen.getByText("Storyblok MVP Changemaker (2026)"),
    ).toBeInTheDocument();
    expect(screen.getByText("MACH X Amsterdam (2026)")).toBeInTheDocument();
    expect(
      screen.getByText("Virgin Media O2 (2022–present)"),
    ).toBeInTheDocument();
  });
});
