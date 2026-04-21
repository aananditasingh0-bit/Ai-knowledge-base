import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Summarize a single text - OPTIMIZED FOR FREE TIER
export const summarizeText = async (text, summaryType = "brief") => {
  try {
    // For free tier, only return brief summaries
    const shortText = text.substring(0, 500); // Limit input to 500 chars
    
    const prompt = `Summarize in 1 sentence max:\n${shortText}`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    console.log(`✅ Summary generated`);
    return summary || "Summary unavailable";
  } catch (error) {
    console.error("❌ Summarization Error:", error.message);
    return ""; // Return empty instead of throwing
  }
};

// Summarize document content - OPTIMIZED
export const summarizeDocument = async (documentText, summaryLength = "brief") => {
  try {
    if (!documentText || documentText.trim() === "") {
      return "No content provided to summarize.";
    }
    
    // Check if content is too short or looks like metadata only
    if (documentText.length < 100) {
      return "Document content is too short to summarize. Please upload a document with more text.";
    }
    
    // For free tier: extract first 3000 chars for better context
    const textToSummarize = documentText.substring(0, 3000); 
    
    const prompt = `You are a professional document summarizer. Read the following document content carefully and provide a comprehensive yet concise summary.

DOCUMENT CONTENT:
"${textToSummarize}"

Generate a summary that:
- Captures the main purpose and key topics
- Highlights the most important information
- Is clear, professional, and informative
- Uses 3-5 sentences
- Does NOT mention the document type or format

Direct summary (no preamble):`;

      console.log("🔄 Calling summarizeDocument API...");
      console.log("📝 Text to summarize (first 100 chars):", textToSummarize.substring(0, 100));
      
      const result = await model.generateContent(prompt);
      const summary = result.response.text();
      
      console.log("✅ Summary API response received");
      console.log("📋 Summary content:", summary);
      
      if (!summary || summary.trim() === "") {
        return "Unable to generate summary. Please check the document content.";
      }
      
      return summary;
  } catch (error) {
    console.error("❌ Document Summarization Error:", error.message);
    console.error("❌ Full error:", error);
    return `[Summary generation failed: ${error.message}. Please try again.]`;
  }
};

// Generate summary for chat response - OPTIMIZED
export const summarizeChatResponse = async (response, shouldSummarize = false) => {
  // Skip summarization in chat to save API calls for free tier
  // Users can read full response
  return "";
};

// Extract summary statistics from text - LIGHTWEIGHT
export const generateSummaryStats = async (text) => {
  try {
    // Quick analysis without API call
    const wordCount = text.split(/\s+/).length;
    return {
      mainTopic: "Document",
      keyThemes: "General content",
      wordCount: wordCount,
      complexity: wordCount > 1000 ? "Moderate" : "Simple"
    };
  } catch (error) {
    console.error("❌ Summary Stats Error:", error.message);
    return null;
  }
};
