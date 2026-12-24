import {
  cleanMarkdown,
  escapeInlineText,
  getSafeHref,
  getString,
  isObject,
  normalizeEscapedNewlines,
  prefixMarkdownLines,
  type StoryblokRichTextMarkdownNode,
} from "./markdown-utils";

type RichTextToMarkdown = (doc: unknown) => string;

const applyTextMarks = (
  text: string,
  marks: StoryblokRichTextMarkdownNode["marks"],
): string => {
  if (!marks?.length) {
    return escapeInlineText(text);
  }

  let output = escapeInlineText(text);

  for (const mark of marks) {
    if (!mark?.type) {
      continue;
    }

    if (mark.type === "code") {
      output = `\`${output.replace(/`/g, "\\`")}\``;
      continue;
    }

    if (mark.type === "bold") {
      output = `**${output}**`;
      continue;
    }

    if (mark.type === "italic") {
      output = `*${output}*`;
      continue;
    }

    if (mark.type === "strike") {
      output = `~~${output}~~`;
      continue;
    }

    if (mark.type === "link") {
      const href = getSafeHref(getString(mark.attrs?.href));
      if (href) {
        output = `[${output}](${href})`;
      }
    }
  }

  return output;
};

const renderRichTextInline = (node: StoryblokRichTextMarkdownNode): string => {
  if (node.type === "text" && typeof node.text === "string") {
    return applyTextMarks(node.text, node.marks);
  }

  if (node.type === "hard_break") {
    return "  \n";
  }

  if (!Array.isArray(node.content)) {
    return "";
  }

  return node.content.map(renderRichTextInline).join("");
};

const renderRichTextBlocks = (
  nodes: StoryblokRichTextMarkdownNode[],
  listDepth = 0,
): string => {
  const blocks = nodes
    .map((node) => renderRichTextBlock(node, listDepth))
    .filter((value) => value.trim().length > 0);

  return blocks.join("\n\n");
};

const renderRichTextBlock = (
  node: StoryblokRichTextMarkdownNode,
  listDepth = 0,
): string => {
  const children = Array.isArray(node.content) ? node.content : [];

  if (node.type === "paragraph") {
    return renderRichTextInline(node).trim();
  }

  if (node.type === "heading") {
    const rawLevel = node.attrs?.level;
    const level =
      typeof rawLevel === "number" && Number.isFinite(rawLevel) ? rawLevel : 2;
    const headingLevel = Math.min(6, Math.max(1, level));
    const headingText = renderRichTextInline(node).trim();
    return `${"#".repeat(headingLevel)} ${headingText}`;
  }

  if (node.type === "blockquote") {
    const body = renderRichTextBlocks(children, listDepth);
    return prefixMarkdownLines(body, "> ");
  }

  if (node.type === "code_block" || node.type === "codeBlock") {
    const language = getString(node.attrs?.class)
      ?.replace(/^language-/, "")
      .toLowerCase();
    const code = normalizeEscapedNewlines(
      children.map((child) => child.text ?? "").join(""),
    );
    return `\`\`\`${language ?? ""}\n${code}\n\`\`\``;
  }

  if (node.type === "horizontal_rule") {
    return "---";
  }

  if (node.type === "bullet_list" || node.type === "ordered_list") {
    const ordered = node.type === "ordered_list";
    const indent = "  ".repeat(listDepth);
    const listLines = children
      .filter((child) => child.type === "list_item")
      .map((item, index) => {
        const marker = ordered ? `${index + 1}.` : "-";
        const itemBody = renderRichTextBlocks(item.content ?? [], listDepth + 1)
          .replace(/\n{3,}/g, "\n\n")
          .trim();
        if (!itemBody) {
          return `${indent}${marker}`;
        }

        const [firstLine, ...rest] = itemBody.split("\n");
        const head = `${indent}${marker} ${firstLine}`;
        if (rest.length === 0) {
          return head;
        }

        const continuation = rest
          .map((line) => `${indent}   ${line}`)
          .join("\n");

        return `${head}\n${continuation}`;
      });

    return listLines.join("\n");
  }

  if (node.type === "list_item") {
    return renderRichTextBlocks(children, listDepth + 1);
  }

  return renderRichTextBlocks(children, listDepth);
};

export const createRichTextToMarkdown = (): RichTextToMarkdown => {
  return (doc: unknown): string => {
    if (!isObject(doc)) {
      return "";
    }

    const root = doc as StoryblokRichTextMarkdownNode;
    const content = Array.isArray(root.content) ? root.content : [];
    return cleanMarkdown(renderRichTextBlocks(content));
  };
};
