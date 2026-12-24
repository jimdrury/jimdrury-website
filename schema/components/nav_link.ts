import { boolean, nestable, text } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "nav_link",
  display_name: "Nav Link",
  folder: "components",
  preview_field: "label",
  schema: [
    text({
      name: "label",
      required: true,
    }),
    text({
      name: "href",
      required: true,
      description: "Internal path or absolute URL.",
    }),
    boolean({
      name: "footer_only",
      default_value: false,
      description: "Keep this link in the footer and out of the header.",
    }),
  ],
});
