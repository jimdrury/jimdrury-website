import { nestable, number, text } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "recent_posts",
  display_name: "Recent posts",
  folder: "components",
  preview_field: "title",
  schema: [
    text({
      name: "title",
      description: "Section heading (defaults to Recent Writing)",
      default_value: "Recent posts",
    }),
    number({
      name: "count",
      description:
        "How many recent articles to show, including the featured lead post",
      default_value: 5,
      min_value: 1,
      max_value: 12,
    }),
  ],
});
