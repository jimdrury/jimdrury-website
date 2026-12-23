import { blocks, nestable } from "@jimdrury/storyblok-component-schema";
import stat_item from "./stat_item";

export default nestable({
  name: "stat_strip",
  display_name: "Stat strip",
  folder: "components",
  schema: [
    blocks({
      name: "items",
      required: true,
      minimum: 1,
      maximum: 4,
      allowed_components: [stat_item],
    }),
  ],
});
