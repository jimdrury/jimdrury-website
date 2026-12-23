import { nestable, text } from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "stream_band",
  display_name: "Stream band",
  folder: "components",
  preview_field: "title",
  schema: [
    text({
      name: "eyebrow",
      default_value: "LIVE DEVELOPER STREAMS  /  @JIM_DRURY",
    }),
    text({
      name: "title",
      required: true,
    }),
    text({
      name: "cta_label",
      default_value: "View stream kit →",
    }),
    text({
      name: "cta_url",
      default_value: "https://x.com/jim_drury",
      description: "Same-origin path or https URL.",
    }),
  ],
});
