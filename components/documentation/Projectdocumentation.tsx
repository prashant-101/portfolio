
import mammoth from "mammoth";
import fs from "fs/promises";
import path from "path";

interface Props {
  docxUrl: string;
}

export default async function ProjectDocumentation({
  docxUrl,
}: Props) {
  try {
    // Remove the starting slash from the public URL
    const relativePath = docxUrl.replace(/^\/+/, "");

    // Locate the actual DOCX file inside public
    const publicDirectory = path.resolve(process.cwd(), "public");
    const filePath = path.resolve(publicDirectory, relativePath);

    // Prevent paths outside the public directory
    if (!filePath.startsWith(publicDirectory + path.sep)) {
      throw new Error("Invalid documentation path");
    }

    // Read the DOCX file
    const buffer = await fs.readFile(filePath);
    console.log("Buffer type:", Buffer.isBuffer(buffer));
console.log("Buffer size:", buffer.length);
console.log("DOCX signature:", buffer.subarray(0, 4).toString("hex"));

    // Convert DOCX to HTML
   const result = await mammoth.convertToHtml({
  buffer: Buffer.from(buffer),
});

console.log("Conversion result:", result.value);
    return (
      <div
        className="documentation-content"
        dangerouslySetInnerHTML={{ __html: result.value }}
      />
    );
  } catch (error) {
    console.error("Documentation loading error:", error);

    return (
      <div className="documentation-error">
        <h3>Documentation unavailable</h3>
        <p>Unable to load the project documentation.</p>
      </div>
    );
  }
}
