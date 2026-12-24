import { describe, expect, it } from "vitest";
import { labelMermaidSvg } from "./label-mermaid-svg";

describe("labelMermaidSvg", () => {
  it("adds an accessible name to the rendered Mermaid SVG", () => {
    const labelled = labelMermaidSvg(
      '<svg class="mermaid" width="400" height="200"><text>Start</text></svg>',
      "Flowchart from start to end",
    );

    expect(labelled).toContain('role="img"');
    expect(labelled).toContain('aria-label="Flowchart from start to end"');
    expect(labelled).toContain("<title>Flowchart from start to end</title>");
  });
});
