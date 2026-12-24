import {
  blocks,
  contentType,
  textarea,
} from "@jimdrury/storyblok-component-schema";
import navLink from "../components/nav_link";
import socialLink from "../components/social_link";

export default contentType({
  name: "site_settings",
  display_name: "Site Settings",
  folder: "pages",
  schema: [
    blocks({
      name: "header_links",
      allowed_components: [navLink],
      description: "Header navigation. Contact stays footer-only.",
    }),
    blocks({
      name: "footer_links",
      allowed_components: [navLink],
      description: "Footer links, including Contact.",
    }),
    blocks({
      name: "social_links",
      allowed_components: [socialLink],
      description:
        "Single source for contact, footer, and Organization.sameAs profiles.",
    }),
    textarea({
      name: "article_end_cta",
      description: "Shared end-of-post CTA copy in Markdown.",
    }),
  ],
});
