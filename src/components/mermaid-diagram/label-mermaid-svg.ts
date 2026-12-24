const escapeXml = (value: string): string => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
};

export const labelMermaidSvg = (svgMarkup: string, name: string): string => {
  const accessibleName = name.trim() || "Mermaid diagram";
  const escaped = escapeXml(accessibleName);

  if (!svgMarkup.includes("<svg")) {
    return svgMarkup;
  }

  let labelled = svgMarkup.replace(
    /<svg\b([^>]*)>/,
    (_match, attrs: string) => {
      const withoutRole = attrs
        .replace(/\srole="[^"]*"/g, "")
        .replace(/\saria-label="[^"]*"/g, "");
      return `<svg${withoutRole} role="img" aria-label="${escaped}">`;
    },
  );

  if (!/<title[\s>]/.test(labelled)) {
    labelled = labelled.replace(
      /<svg\b[^>]*>/,
      (openTag) => `${openTag}<title>${escaped}</title>`,
    );
  }

  return labelled;
};
