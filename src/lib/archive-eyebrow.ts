const POST_COUNT_PATTERN = /\d+\s+POSTS/i;

export const withArchivePostCount = (
  eyebrow: string | undefined,
  total: number,
): string => {
  const safeTotal = Number.isFinite(total) ? Math.max(0, Math.trunc(total)) : 0;
  const label = `${safeTotal} POSTS`;

  if (!eyebrow || eyebrow.trim().length === 0) {
    return `BLOG ARCHIVE  /  ${label}`;
  }

  if (POST_COUNT_PATTERN.test(eyebrow)) {
    return eyebrow.replace(POST_COUNT_PATTERN, label);
  }

  return eyebrow;
};
