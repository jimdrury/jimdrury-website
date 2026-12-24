import { blocks, nestable, text } from "@jimdrury/storyblok-component-schema";
import socialLink from "./social_link";

export default nestable({
  name: "social_links",
  display_name: "Social Links",
  folder: "components",
  preview_field: "heading",
  schema: [
    text({
      name: "heading",
      description: "Optional heading above the profile list.",
    }),
    blocks({
      name: "links",
      allowed_components: [socialLink],
      required: true,
      minimum: 1,
    }),
  ],
});
