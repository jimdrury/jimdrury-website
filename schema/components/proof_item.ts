import { nestable, text } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "proof_item",
  display_name: "Proof item",
  folder: "components",
  preview_field: "value",
  schema: [
    text({
      name: "label",
      required: true,
      description: "Short label such as a year or SPEAKER.",
    }),
    text({
      name: "value",
      required: true,
      description: "Proof text shown beside the label.",
    }),
  ],
});
