import {
  boolean,
  nestable,
  text,
  textarea,
} from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "project_item",
  display_name: "Project Item",
  folder: "components",
  preview_field: "name",
  schema: [
    text({
      name: "name",
      required: true,
      description: "Public project or repository name.",
    }),
    textarea({
      name: "summary",
      description: "Short lead sentence shown under the project name.",
    }),
    textarea({
      name: "details",
      description:
        "Longer project description. Separate paragraphs with a blank line.",
    }),
    text({
      name: "github_url",
      description: "GitHub repository URL.",
    }),
    text({
      name: "npm_url",
      description: "Optional npm package URL.",
    }),
    text({
      name: "docs_url",
      description: "Optional documentation URL.",
    }),
    text({
      name: "github_label",
      description: "Visible GitHub link label.",
    }),
    text({
      name: "npm_label",
      description: "Visible npm link label.",
    }),
    text({
      name: "docs_label",
      description: "Visible documentation link label.",
    }),
    boolean({
      name: "featured",
      default_value: false,
      description: "Render this project as the flagship listing.",
    }),
  ],
});
