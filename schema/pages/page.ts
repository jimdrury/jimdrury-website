import {
  blocks,
  boolean,
  contentType,
  tab,
  text,
  textarea,
} from "@jimdrury/storyblok-component-schema";

export default contentType({
  name: "page",
  display_name: "Page",
  folder: "pages",
  schema: [
    boolean({
      name: "header",
      default_value: true,
      required: false,
      description:
        "Show the page title banner. Turn off when the body already includes a hero or page header.",
    }),
    blocks({
      name: "body",
      allowed_folders: ["layout", "components"],
    }),
    tab({
      name: "seo",
      display_name: "SEO",
      fields: [
        text({
          name: "meta_title",
          description:
            "Optional SEO title. Falls back to the current page title until this field is populated.",
        }),
        textarea({
          name: "meta_description",
          max_length: 160,
          description:
            "Optional SEO description. Falls back to the current page description until this field is populated.",
        }),
        boolean({
          name: "noindex",
          default_value: false,
          description:
            "Hide this page from search engines. Leave off to keep the current indexable behaviour.",
        }),
      ],
    }),
  ],
});
