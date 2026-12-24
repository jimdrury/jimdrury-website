import { describe, expect, it } from "vitest";
import {
  renderBlogIndexMarkdown,
  renderContactMarkdown,
  renderPostListMarkdown,
  renderProjectsMarkdown,
} from "./static-page-markdown";

describe("static page markdown", () => {
  it("lists projects without n8n or radarr", () => {
    const markdown = renderProjectsMarkdown();

    expect(markdown).toContain("# Projects");
    expect(markdown).toContain("@jimdrury/storyblok-component-schema");
    expect(markdown).not.toMatch(/n8n|radarr/i);
  });

  it("lists contact profiles and labels Twitter", () => {
    const markdown = renderContactMarkdown();

    expect(markdown).toContain("https://github.com/jimdrury");
    expect(markdown).toContain("Twitter: https://x.com/jim_drury");
    expect(markdown).not.toMatch(/mailto:|@jimdrury\.co\.uk|tel:/i);
    expect(markdown).not.toMatch(/\bX\b/);
  });

  it("lists blog posts with canonical paths", () => {
    const markdown = renderBlogIndexMarkdown([
      {
        title: "WebMCP solves MCP discovery",
        path: "/blog/nextjs/webmcp-solves-mcp-discovery",
      },
    ]);

    expect(markdown).toContain("# Blog");
    expect(markdown).toContain(
      "[WebMCP solves MCP discovery](https://www.jimdrury.co.uk/blog/nextjs/webmcp-solves-mcp-discovery)",
    );
  });

  it("renders a recent posts section", () => {
    const markdown = renderPostListMarkdown("Recent posts", [
      {
        title: "WebMCP solves MCP discovery",
        path: "/blog/nextjs/webmcp-solves-mcp-discovery",
      },
    ]);

    expect(markdown).toContain("## Recent posts");
    expect(markdown).toContain(
      "[WebMCP solves MCP discovery](https://www.jimdrury.co.uk/blog/nextjs/webmcp-solves-mcp-discovery)",
    );
  });
});
