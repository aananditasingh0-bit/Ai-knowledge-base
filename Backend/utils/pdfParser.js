import { createRequire } from "module";
const require = createRequire(import.meta.url);
let pdfParse;

// Load pdf-parse with proper CommonJS handling
try {
  const pdfParseModule = require("pdf-parse");
  pdfParse = pdfParseModule.default || pdfParseModule;
} catch (error) {
  console.error("❌ Failed to load pdf-parse:", error.message);
}

/**
 * Extract text content from PDF buffer
 * @param {Buffer} fileBuffer - PDF file buffer
 * @returns {Promise<string>} - Extracted text content
 */
export const extractPdfText = async (fileBuffer) => {
  try {
    if (!pdfParse) {
      throw new Error("PDF parser not initialized");
    }
    
    console.log("📄 Parsing PDF...");
    
    const pdfData = await pdfParse(fileBuffer);
    const extractedText = pdfData.text;
    
    console.log("✅ PDF parsed successfully");
    console.log(`📊 Extracted ${pdfData.numpages} pages, ${extractedText.length} characters`);
    
    if (!extractedText || extractedText.trim() === "") {
      console.warn("⚠️ No text content found in PDF");
      return "";
    }
    
    // Clean up the text: remove extra whitespace, fix encoding issues
    const cleanedText = extractedText
      .replace(/\r\n/g, "\n") // Normalize line breaks
      .replace(/\n\n+/g, "\n\n") // Remove excessive line breaks
      .replace(/\s+/g, " ") // Remove excessive spaces
      .trim();
    
    return cleanedText;
  } catch (error) {
    console.error("❌ PDF Extraction Error:", error.message);
    throw new Error(`Failed to parse PDF: ${error.message}`);
  }
};
