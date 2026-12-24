import {
  blocks,
  boolean,
  nestable,
  option,
  richtext,
  text,
} from "@jimdrury/storyblok-component-schema";
import badge from "./badge";

export default nestable({
  name: "page_header",
  display_name: "Page Header",
  folder: "components",
  preview_field: "title",
  schema: [
    text({
      name: "eyebrow",
      description:
        "Mono label above the title, for example BLOG ARCHIVE / 31 POSTS.",
    }),
    blocks({
      name: "badge",
      description: "Optional badge shown above the title",
      allowed_components: [badge],
      maximum: 1,
    }),
    text({
      name: "title",
      required: true,
      description: "Primary page heading",
    }),
    richtext({
      name: "subtitle",
      description: "Optional supporting text below the title",
    }),
    boolean({
      name: "show_filters",
      description: "Show blog category filter pills under the heading.",
      default_value: false,
      inline_label: true,
    }),
    option({
      name: "variant",
      description:
        "Aurora background treatment for this page header. Defaults to hero (dark navy and orange).",
      default_value: "hero",
      options: [
        { name: "Dark navy & orange (hero / default)", value: "hero" },
        {
          name: "Dark teal & amber (Projects / Variant C)",
          value: "tealAmber",
        },
        {
          name: "Dark indigo & copper (Contact / Variant C)",
          value: "indigoCopper",
        },
        { name: "Tonal orange inverse (Variant A)", value: "tonalOrange" },
        { name: "Orange & indigo inverse (Variant B)", value: "indigoOrange" },
        { name: "Subtle dark band", value: "band" },
        { name: "Orange", value: "orange" },
      ],
    }),
  ],
});
