import { nestable, text } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "stat_item",
  display_name: "Stat item",
  folder: "components",
  preview_field: "value",
  schema: [
    text({
      name: "value",
      required: true,
      description: "Headline figure, for example 4,000+.",
    }),
    text({
      name: "label",
      required: true,
      description: "What the figure measures.",
    }),
  ],
});
