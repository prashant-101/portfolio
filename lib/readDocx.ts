import mammoth from "mammoth";
import sanitizeHtml from "sanitize-html";

export async function readDocx(docxUrl: string) {
  // Only allow paths within the public content directory.
  if (
    !docxUrl.startsWith("/content/") ||
    docxUrl.includes("..") ||
    docxUrl.includes("\\")
  ) {
    throw new Error("Invalid DOCX URL");
  }

  const fileUrl = new URL(
    docxUrl,
    "http://localhost"
  );

  const filePath = `${process.cwd()}/public${fileUrl.pathname}`;

  const fs = await import("node:fs/promises");
  const buffer = await fs.readFile(filePath);

  const result = await mammoth.convertToHtml({
    buffer
  });

  return sanitizeHtml(result.value, {
    allowedTags: [
      "h1", "h2", "h3", "h4",
      "p", "strong", "b", "em", "i",
      "ul", "ol", "li", "a",
      "blockquote", "table", "thead",
      "tbody", "tr", "th", "td",
      "br", "hr"
    ],
    allowedAttributes: {
      a: ["href", "title"]
    },
    allowedSchemes: ["http", "https", "mailto"]
  });
}