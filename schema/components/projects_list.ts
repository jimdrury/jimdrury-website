import { blocks, nestable, text } from "@jimdrury/storyblok-component-schema";
import projectItem from "./project_item";

export default nestable({
  name: "projects_list",
  display_name: "Projects List",
  folder: "components",
  preview_field: "heading",
  schema: [
    text({
      name: "heading",
      description: "Optional heading above this group of projects.",
    }),
    blocks({
      name: "items",
      allowed_components: [projectItem],
      required: true,
      minimum: 1,
    }),
  ],
});
