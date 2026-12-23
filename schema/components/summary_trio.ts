import { nestable, text, textarea } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "summary_trio",
  display_name: "Summary trio",
  folder: "components",
  preview_field: "title",
  schema: [
    text({
      name: "title",
      description: "Mono label above the three columns.",
      default_value: "ON STAGE, AWARDS & CAREER",
    }),
    textarea({
      name: "recognition",
      required: true,
      description: "One recognition item per line.",
    }),
    textarea({
      name: "speaking",
      required: true,
      description: "One speaking item per line.",
    }),
    textarea({
      name: "career",
      required: true,
      description: "One career item per line.",
    }),
  ],
});
