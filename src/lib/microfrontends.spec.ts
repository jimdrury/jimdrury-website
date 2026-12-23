/** @vitest-environment node */

import path from "node:path";
import { validateRouting } from "@vercel/microfrontends/next/testing";
import { describe, expect, it } from "vitest";

const microfrontendsConfigPath = path.join(
  import.meta.dirname,
  "../../microfrontends.json",
);

describe("microfrontends routing", () => {
  it("routes the personal site and Storyblok schema docs to the correct apps", () => {
    expect(() => {
      validateRouting(microfrontendsConfigPath, {
        "jimdrury-website": ["/", "/blog", "/about", "/docs"],
        "storyblok-component-schema-docs": [
          "/docs/storyblok-component-schema",
          "/docs/storyblok-component-schema/setup",
          "/docs/storyblok-component-schema/field-type/text",
          "/vc-ap-ccda0d/_next/static/chunk.js",
        ],
      });
    }).not.toThrow();
  });
});
