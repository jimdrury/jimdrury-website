import { nestable, richtext, text } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "award",
  display_name: "Award",
  folder: "components",
  preview_field: "title",
  schema: [
    text({
      name: "year",
      description: "Year the award was received.",
    }),
    text({
      name: "title",
      required: true,
      description: "Award name shown as the heading.",
    }),
    text({
      name: "company",
      description: "Awarding organisation.",
    }),
    richtext({
      name: "description",
      description: "Rich text content displayed below the title.",
      allow_target_blank: true,
    }),
  ],
});
