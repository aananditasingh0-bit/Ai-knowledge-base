import { summarizeDocument } from "../services/summarizationService.js";

// ============ PROCESS DOCUMENT ============
// Simple text file processing - TXT and MD files only
export const processDocumentFromJSON = async (req, res) => {
  try {
    const { content, fileName } = req.body;

    console.log("\n========== DOCUMENT PROCESSING ==========");
    console.log("📄 File Name:", fileName);
    console.log("📏 Content Length:", content ? content.length : 0);

    // Validate input
    if (!content || content.trim().length === 0) {
      console.error("❌ Missing or empty content");
      return res.status(400).json({
        error: "No content provided",
        details: "File is empty or missing content",
      });
    }

    if (!fileName || fileName.trim().length === 0) {
      console.error("❌ Missing fileName");
      return res.status(400).json({
        error: "No fileName provided",
        details: "Please provide a fileName",
      });
    }

    // Generate summary
    console.log("🔄 Generating summary...");
    let summary = "";
    try {
      summary = await summarizeDocument(content, "brief");
      console.log("✅ Summary generated successfully");
    } catch (error) {
      console.warn("⚠️ Summary generation failed:", error.message);
      summary = "Summary temporarily unavailable. Document content stored for chat.";
    }

    // Store content for chat
    global.fileData = content;
    console.log("✅ Content stored for chatbot");
    console.log("========== SUCCESS ==========\n");

    // Return success
    res.json({
      success: true,
      document: {
        fileName,
        summary,
        contentLength: content.length,
      },
    });
  } catch (error) {
    console.error("❌ ERROR:", error.message);
    console.error("Stack:", error.stack);
    res.status(500).json({
      error: "Processing failed",
      details: error.message,
    });
  }
};

// ============ STUBS FOR OTHER ENDPOINTS ============
export const getDocument = async (req, res) => {
  res.json({ message: "Get document endpoint" });
};

export const getAllDocuments = async (req, res) => {
  res.json({ documents: [] });
};

export const addTopicsToDocument = async (req, res) => {
  res.json({ message: "Add topics endpoint" });
};

export const deleteDocument = async (req, res) => {
  res.json({ message: "Delete document endpoint" });
};
