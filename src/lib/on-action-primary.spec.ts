import { describe, expect, it } from "vitest";
import { ON_ACTION_PRIMARY_CLASSNAME } from "./on-action-primary";

describe("ON_ACTION_PRIMARY_CLASSNAME", () => {
  it("pairs the action fill with readable text tokens", () => {
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain("bg-[var(--action-primary)]");
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "text-[var(--action-primary-text)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[--text-primary:var(--action-primary-text)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[--text-accent-aa:var(--bg-void)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[--inline-code-bg:var(--bg-void)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[--inline-code-fg:var(--action-secondary)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[&_:not(pre)>code]:bg-[var(--bg-void)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[&_:not(pre)>code]:text-[var(--action-secondary)]",
    );
  });

  it("keeps prose-invert bold and markers on the action text colour", () => {
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[--tw-prose-invert-bold:var(--action-primary-text)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[&_strong]:text-[var(--action-primary-text)]",
    );
    expect(ON_ACTION_PRIMARY_CLASSNAME).toContain(
      "[&_li::marker]:text-[var(--action-primary-text)]",
    );
  });
});
