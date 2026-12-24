import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/blog", () => {
  return {
    getDefaultStoryCategory: vi.fn(() => "nextjs"),
    getStoryDateTime: vi.fn(() => "2026-03-21T12:00:00.000Z"),
    formatStoryDate: vi.fn(() => "Mar 21, 2026"),
  };
});

import {
  renderArticleMarkdown,
  renderPageMarkdown,
} from "@/lib/article-markdown";
import type { BlogStory } from "@/storyblok/blog-listings-utils";

const buildStory = (): BlogStory => {
  return {
    id: 101,
    name: "Markdown Output Test",
    slug: "markdown-output-test",
    full_slug: "blog/markdown-output-test",
    tag_list: ["nextjs", "ai"],
    first_published_at: "2026-03-20T12:00:00.000Z",
    published_at: "2026-03-21T12:00:00.000Z",
    content: {
      component: "article",
      excerpt: "Test excerpt",
      body: [
        {
          _uid: "heading-1",
          component: "typography",
          as: "h2",
          content: "Section title",
        },
        {
          _uid: "rich-1",
          component: "rich_text",
          content: {
            type: "doc",
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    text: "Paragraph text.",
                  },
                  {
                    type: "text",
                    text: "Safe link",
                    marks: [
                      {
                        type: "link",
                        attrs: {
                          href: "https://example.com/docs",
                        },
                      },
                    ],
                  },
                  {
                    type: "text",
                    text: "Unsafe link",
                    marks: [
                      {
                        type: "link",
                        attrs: {
                          href: "javascript:alert(1)",
                        },
                      },
                    ],
                  },
                ],
              },
              {
                type: "bullet_list",
                content: [
                  {
                    type: "list_item",
                    content: [
                      {
                        type: "paragraph",
                        content: [{ type: "text", text: "Item one" }],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        },
        {
          _uid: "snippet-1",
          component: "snippet",
          contents: {
            code: "console.log('hello')",
            language: "js",
            title: "Example code",
          },
        },
        {
          _uid: "mermaid-1",
          component: "mermaid",
          source: "flowchart LR\n  A[Start] --> B[End]",
          title: "Request flow",
          caption: "Happy path",
        },
      ],
    },
  };
};

describe("renderArticleMarkdown", () => {
  it("renders front matter and article body as markdown", async () => {
    const markdown = await renderArticleMarkdown(buildStory());

    expect(markdown).toContain('title: "Markdown Output Test"');
    expect(markdown).toContain('slug: "markdown-output-test"');
    expect(markdown).toContain('path: "/blog/nextjs/markdown-output-test"');
    expect(markdown).toContain(
      'canonical_url: "https://www.jimdrury.co.uk/blog/nextjs/markdown-output-test"',
    );
    expect(markdown).toContain('excerpt: "Test excerpt"');
    expect(markdown).toContain('title: "Markdown Output Test"');
    expect(markdown).toContain("url:");
    expect(markdown).toContain("updated_at:");
    expect(markdown).toContain("tags:");
    expect(markdown).toContain('  - "nextjs"');
    expect(markdown).toContain("## Section title");
    expect(markdown).toContain("Paragraph text.");
    expect(markdown).toContain("[Safe link](https://example.com/docs)");
    expect(markdown).toContain("Unsafe link");
    expect(markdown).not.toContain("javascript:");
    expect(markdown).toContain("- Item one");
    expect(markdown).toContain("_Example code_");
    expect(markdown).toContain("```js\nconsole.log('hello')\n```");
    expect(markdown).toContain("_Request flow_");
    expect(markdown).toContain(
      "```mermaid\nflowchart LR\n  A[Start] --> B[End]\n```",
    );
    expect(markdown).toContain("_Happy path_");
    expect(markdown).toContain(
      "Got a conference, meetup or workshop that could do with a bit of this? [Invite me to speak](/contact), or come and argue with me on [Twitter](https://x.com/jim_drury).",
    );
  });

  it("turns escaped snippet newlines into a real markdown code fence", async () => {
    const story = buildStory();
    story.content.body = [
      {
        _uid: "snippet-tree",
        component: "snippet",
        contents: {
          code: "my-connector/\\n├── package.json\\n├── src/",
          language: "text",
          title: "my-connector/",
        },
      },
    ];

    const markdown = await renderArticleMarkdown(story);

    expect(markdown).toContain(
      "```text\nmy-connector/\n├── package.json\n├── src/\n```",
    );
    expect(markdown).not.toContain("\\n");
  });

  it("falls back to a heading when no body markdown is available", async () => {
    const story = buildStory();
    story.content.body = [];

    const markdown = await renderArticleMarkdown(story);

    expect(markdown).toContain("# Markdown Output Test");
  });

  it("omits path and canonical_url when the article has no category", async () => {
    const { getDefaultStoryCategory } = await import("@/lib/blog");
    vi.mocked(getDefaultStoryCategory).mockReturnValue(null);

    const markdown = await renderArticleMarkdown(buildStory());

    expect(markdown).not.toContain("/blog/null");
    expect(markdown).not.toContain("path:");
    expect(markdown).not.toContain("canonical_url:");
  });
});

describe("renderPageMarkdown", () => {
  it("renders a page title and nested body copy", async () => {
    const markdown = await renderPageMarkdown({
      name: "About",
      content: {
        component: "page",
        body: [
          {
            _uid: "copy-1",
            component: "typography",
            content: "About Jim Drury.",
          },
        ],
      },
    });

    expect(markdown).toContain("# About");
    expect(markdown).toContain("About Jim Drury.");
  });

  it("renders speaking nested in about-page content bands and grids", async () => {
    const markdown = await renderPageMarkdown({
      name: "About Me",
      content: {
        component: "page",
        body: [
          {
            _uid: "band-1",
            component: "content_band",
            body: [
              {
                _uid: "grid-1",
                component: "grid",
                items: [
                  {
                    _uid: "item-1",
                    component: "grid_item",
                    body: [
                      {
                        _uid: "heading-1",
                        component: "typography",
                        as: "h2",
                        content: "ON STAGE  /  SPEAKING",
                      },
                      {
                        _uid: "events-1",
                        component: "public_events",
                        events: [
                          {
                            _uid: "event-1",
                            component: "public_event",
                            event_date: "2026-09-29",
                            title: "MACH X Amsterdam",
                            description: "Talk on agentic engineering.",
                            organizer: "MACH Alliance",
                          },
                        ],
                      },
                      {
                        _uid: "cta-1",
                        component: "rich_text",
                        content: {
                          type: "doc",
                          content: [
                            {
                              type: "paragraph",
                              content: [
                                {
                                  type: "text",
                                  text: "invite me to speak",
                                  marks: [
                                    {
                                      type: "link",
                                      attrs: {
                                        href: "https://www.jimdrury.co.uk/contact",
                                      },
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    });

    expect(markdown).toContain("ON STAGE  /  SPEAKING");
    expect(markdown).toContain("## Speaking");
    expect(markdown).toContain("**MACH X Amsterdam**");
    expect(markdown).toContain(
      "[invite me to speak](https://www.jimdrury.co.uk/contact)",
    );
  });

  it("renders speaking, awards, and recognition from homepage bloks", async () => {
    const markdown = await renderPageMarkdown({
      name: "Home",
      content: {
        component: "page",
        body: [
          {
            _uid: "trio-1",
            component: "summary_trio",
            recognition: "Storyblok MVP\nInnovation Trailblazer",
            speaking: "MACH X Amsterdam (2026)",
            career: "Virgin Media O2",
          },
          {
            _uid: "awards-1",
            component: "accolades",
            title: "Awards",
            awards: [
              {
                _uid: "award-1",
                component: "award",
                year: "2024",
                title: "Storyblok MVP",
                company: "Storyblok",
              },
            ],
          },
          {
            _uid: "events-1",
            component: "public_events",
            events: [
              {
                _uid: "event-1",
                component: "public_event",
                event_date: "2026-03-01",
                title: "MACH X",
                description: "Talk on agentic engineering.",
                organizer: "MACH Alliance",
              },
            ],
          },
        ],
      },
    });

    expect(markdown).toContain("## Recognition");
    expect(markdown).toContain("- Storyblok MVP");
    expect(markdown).toContain("## Speaking");
    expect(markdown).toContain("MACH X Amsterdam (2026)");
    expect(markdown).toContain("## Awards");
    expect(markdown).toContain("Storyblok MVP");
    expect(markdown).toContain("**MACH X**");
  });

  it("labels Twitter stream CTAs as Twitter", async () => {
    const markdown = await renderPageMarkdown({
      name: "Home",
      content: {
        component: "page",
        body: [
          {
            _uid: "stream-1",
            component: "stream_band",
            title: "Watch the latest build sessions",
            cta_label: "Follow on X →",
            cta_url: "https://x.com/jim_drury",
          },
        ],
      },
    });

    expect(markdown).toContain(
      "[Follow on Twitter →](https://x.com/jim_drury)",
    );
    expect(markdown).not.toContain("Follow on X");
  });
});
