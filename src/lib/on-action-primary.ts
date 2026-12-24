/**
 * Surface styles for content on `--action-primary`.
 * Nested typography and rich text read these tokens, so they must be remapped
 * here rather than only setting `color` on the wrapper.
 */
export const ON_ACTION_PRIMARY_CLASSNAME = [
  "bg-[var(--action-primary)]",
  "text-[var(--action-primary-text)]",
  "[--text-primary:var(--action-primary-text)]",
  "[--text-headline:var(--action-primary-text)]",
  "[--text-secondary:var(--action-primary-text)]",
  "[--text-muted:var(--bg-void)]",
  "[--text-accent-aa:var(--bg-void)]",
  "[--focus-ring:var(--bg-void)]",
  "[--inline-code-bg:var(--bg-void)]",
  "[--inline-code-fg:var(--action-secondary)]",
  "[&_:not(pre)>code]:bg-[var(--bg-void)]",
  "[&_:not(pre)>code]:text-[var(--action-secondary)]",
].join(" ");
