import {
  asset,
  blocks,
  nestable,
  option,
  text,
} from "@jimdrury/storyblok-component-schema";
import badge from "./badge";
import proof_item from "./proof_item";
import rich_text from "./rich_text";
import typography from "./typography";

export default nestable({
  name: "hero",
  display_name: "Hero",
  folder: "components",
  schema: [
    text({
      name: "eyebrow",
      description: "Mono label above the title.",
    }),
    blocks({
      name: "badge",
      description: "Optional badge shown above the title",
      allowed_components: [badge],
      maximum: 1,
    }),
    blocks({
      name: "title",
      required: true,
      description: "Main heading rendered as a Typography block.",
      allowed_components: [typography],
      maximum: 1,
    }),
    blocks({
      name: "blurb",
      required: true,
      description: "Supporting rich text below the title.",
      allowed_components: [rich_text],
      maximum: 1,
    }),
    asset({
      name: "portrait",
      filetypes: ["images"],
    }),
    text({
      name: "primary_label",
      description: "Primary call to action label.",
    }),
    text({
      name: "primary_url",
      description: "Primary call to action URL.",
    }),
    text({
      name: "secondary_label",
      description: "Secondary text link label.",
    }),
    text({
      name: "secondary_url",
      description: "Secondary text link URL.",
    }),
    blocks({
      name: "proof_items",
      description: "Optional proof strip under the hero.",
      allowed_components: [proof_item],
      maximum: 4,
    }),
    option({
      name: "density",
      description:
        "Compact reduces the display scale and padding so the hero fits above the fold.",
      default_value: "default",
      options: [
        { name: "Default", value: "default" },
        { name: "Compact", value: "compact" },
      ],
    }),
  ],
});
