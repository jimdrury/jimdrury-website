import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { VariantPreview } from "./variant-preview";

describe("VariantPreview", () => {
  it("shows one Aurora variant at a time when picked", async () => {
    const user = userEvent.setup();
    render(
      <VariantPreview
        intro={<h1>Aurora header variants</h1>}
        frames={[
          { id: "baseline", content: <p>Baseline banner</p> },
          { id: "a", content: <p>Variant A banner</p> },
          { id: "b", content: <p>Variant B banner</p> },
          { id: "c-home", content: <p>C home banner</p> },
          { id: "c-projects", content: <p>C projects banner</p> },
          { id: "c-contact", content: <p>C contact banner</p> },
          { id: "d", content: <p>Variant D banner</p> },
        ]}
      />,
    );

    expect(screen.getByText("Baseline banner")).toBeInTheDocument();
    expect(screen.getByText("Variant D banner")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Variant B" }));

    expect(screen.getByText("Variant B banner")).toBeInTheDocument();
    expect(screen.queryByText("Baseline banner")).toBeNull();
    expect(screen.queryByText("Variant A banner")).toBeNull();
    expect(screen.queryByText("Variant D banner")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Variant C" }));

    expect(screen.getByText("C home banner")).toBeInTheDocument();
    expect(screen.getByText("C projects banner")).toBeInTheDocument();
    expect(screen.getByText("C contact banner")).toBeInTheDocument();
    expect(screen.queryByText("Variant B banner")).toBeNull();
  });
});
