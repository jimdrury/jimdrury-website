const MARKDOWN_TYPE = "text/markdown";
const HTML_TYPE = "text/html";

type AcceptEntry = {
  type: string;
  q: number;
};

const parseAccept = (header: string | null): AcceptEntry[] => {
  if (!header) {
    return [];
  }

  return header
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .map((part) => {
      const [rawType, ...params] = part.split(";").map((value) => value.trim());
      const qParam = params.find((param) => param.startsWith("q="));
      const parsedQ = qParam ? Number.parseFloat(qParam.slice(2)) : 1;
      return {
        type: (rawType ?? "").toLowerCase(),
        q: Number.isFinite(parsedQ) ? parsedQ : 1,
      };
    })
    .filter((entry) => entry.type.length > 0 && entry.q > 0);
};

export const prefersMarkdown = (acceptHeader: string | null): boolean => {
  const entries = parseAccept(acceptHeader);
  const markdown = entries.find(
    (entry) => entry.type === MARKDOWN_TYPE || entry.type === "text/x-markdown",
  );

  if (!markdown) {
    return false;
  }

  const html = entries.find(
    (entry) =>
      entry.type === HTML_TYPE ||
      entry.type === "application/xhtml+xml" ||
      entry.type === "*/*",
  );

  if (!html) {
    return true;
  }

  return markdown.q > html.q;
};

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

export const appendAcceptVary = (headers: Headers): void => {
  const current = headers.get("vary");
  const tokens = new Set(
    (current ?? "")
      .split(",")
      .map((token) => token.trim())
      .filter((token) => token.length > 0),
  );
  tokens.add("Accept");
  tokens.add("Accept-Encoding");
  headers.set("Vary", [...tokens].join(", "));
};
