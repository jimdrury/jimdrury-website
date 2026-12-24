import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectsPage } from "./projects-page";

describe("ProjectsPage", () => {
  it("leads with the Storyblok component schema project and verified facts", () => {
    render(<ProjectsPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Projects",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "@jimdrury/storyblok-component-schema",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /agent native source control backed infrastructure as code/,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", {
        name: "GitHub: jimdrury/jimdrury-component-schema",
      }),
    ).toHaveAttribute(
      "href",
      "https://github.com/jimdrury/jimdrury-component-schema",
    );
    expect(
      screen.getByRole("link", { name: "virginmediao2-storyblok-sdk" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/jimdrury/virginmediao2-storyblok-sdk",
    );
    expect(screen.getByRole("link", { name: "ng-storyblok" })).toHaveAttribute(
      "href",
      "https://github.com/jimdrury/ng-storyblok",
    );
    expect(screen.queryByRole("link", { name: "n8n-nodes-radarr" })).toBeNull();
    expect(document.body.textContent).not.toMatch(/n8n-nodes-radarr/);
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });
});
