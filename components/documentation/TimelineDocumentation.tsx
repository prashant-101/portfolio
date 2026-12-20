import mammoth from "mammoth";
import sanitizeHtml from "sanitize-html";
import { readFile } from "fs/promises";
import path from "path";

interface TimelineDocumentationProps {
  docxUrl?: string;
}

export default async function TimelineDocumentation({
  docxUrl,
}: TimelineDocumentationProps) {
  if (!docxUrl) return null;

  try {
    // Convert public URL into a local file path
    const relativePath = docxUrl.replace(/^\/+/, "");
    const publicDirectory = path.resolve(process.cwd(), "public");
    const filePath = path.resolve(publicDirectory, relativePath);

    // Prevent paths outside the public directory
    if (!filePath.startsWith(publicDirectory + path.sep)) {
      throw new Error("Invalid document path");
    }

    const buffer = await readFile(filePath);

    // Convert DOCX into HTML
    const result = await mammoth.convertToHtml({
      buffer,
    });

    // Sanitize generated HTML
    const cleanHtml = sanitizeHtml(result.value);

    return (
      <section className="timeline-detail__documentation">
        <div className="timeline-detail__documentation-header">
          <span>DOCUMENTATION</span>
          <h2>Detailed Experience</h2>
        </div>

        <article
          className="timeline-detail__document-content"
          dangerouslySetInnerHTML={{
            __html: cleanHtml,
          }}
        />
      </section>
    );
  } catch (error) {
    console.error("Timeline DOCX Error:", error);

    return (
      <section className="timeline-detail__documentation">
        <h2>Documentation</h2>
        <p>Unable to load the documentation.</p>
      </section>
    );
  }
}