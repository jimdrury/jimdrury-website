/**
 * Surface styles for content on `--action-primary`.
 * Nested typography and rich text read these tokens, so they must be remapped
 * here rather than only setting `color` on the wrapper.
 *
 * `prose-invert` paints `strong` / markers with `--tw-prose-invert-bold` (white),
 * which fails contrast on the orange fill. Force those descendants back onto
 * `--action-primary-text` without touching the cream-on-dark inline code chip.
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
  "[--tw-prose-bold:var(--action-primary-text)]",
  "[--tw-prose-invert-bold:var(--action-primary-text)]",
  "[--tw-prose-counters:var(--action-primary-text)]",
  "[--tw-prose-invert-counters:var(--action-primary-text)]",
  "[--tw-prose-bullets:var(--action-primary-text)]",
  "[--tw-prose-invert-bullets:var(--action-primary-text)]",
  "[&_:not(pre)>code]:bg-[var(--bg-void)]",
  "[&_:not(pre)>code]:text-[var(--action-secondary)]",
  "[&_strong]:text-[var(--action-primary-text)]",
  "[&_b]:text-[var(--action-primary-text)]",
  "[&_em]:text-[var(--action-primary-text)]",
  "[&_:is(h1,h2,h3,h4,h5,h6)]:text-[var(--action-primary-text)]",
  "[&_li::marker]:text-[var(--action-primary-text)]",
].join(" ");
