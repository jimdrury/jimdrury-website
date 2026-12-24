import {
  boolean,
  nestable,
  option,
  text,
} from "@jimdrury/storyblok-component-schema";

export default nestable({
  name: "social_link",
  display_name: "Social Link",
  folder: "components",
  preview_field: "label",
  schema: [
    text({
      name: "label",
      required: true,
      description:
        "Visible profile label. Use Twitter for https://x.com/jim_drury.",
    }),
    text({
      name: "url",
      required: true,
      description:
        "Public profile URL. Do not use mailto, tel, or postal links.",
    }),
    option({
      name: "network",
      required: true,
      options: [
        { name: "GitHub", value: "github" },
        { name: "LinkedIn", value: "linkedin" },
        { name: "Twitter", value: "twitter" },
        { name: "YouTube", value: "youtube" },
      ],
    }),
    boolean({
      name: "in_footer",
      default_value: true,
      description: "Show this profile in the site footer.",
    }),
    boolean({
      name: "on_contact",
      default_value: true,
      description: "Show this profile on the contact page.",
    }),
  ],
});
