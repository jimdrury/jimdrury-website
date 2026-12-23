import { blocks, nestable, option } from "@jimdrury/storyblok-component-schema";
import publicEvent from "./public_event";

export default nestable({
  name: "public_events",
  display_name: "Public Events",
  folder: "components",
  schema: [
    option({
      name: "variant",
      description: "Ledger shows compact speaking rows without pagination.",
      default_value: "ledger",
      options: [
        { name: "Ledger", value: "ledger" },
        { name: "Full", value: "full" },
      ],
    }),
    blocks({
      name: "events",
      allowed_components: [publicEvent],
      required: true,
      minimum: 1,
    }),
  ],
});
