import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini API with optimized output tokens
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  generationConfig: {
    temperature: 0.7,
    maxOutputTokens: 500, // Increased for better quality responses
  }
});

const SYSTEM_PROMPT = `You are an expert document analysis assistant. Your job is to:
1. Carefully read and understand the provided document
2. Answer user questions accurately based on the document content
3. Provide detailed and helpful responses
4. If information is not in the document, clearly state that
5. Give concise but complete answers (2-4 sentences)`;

export const askAI = async (question, context) => {
  try {
    console.log("🔄 Calling Gemini API...");
    console.log("📄 Document context available:", context ? `${context.length} characters` : "None");
    
    // OPTIMIZATION: Limit context to first 4000 chars for better understanding
    const limitedContext = context ? context.substring(0, 4000) : "";
    
    console.log("🔍 Context being sent:", limitedContext.substring(0, 100) + "...");
    
    // Build comprehensive prompt
    const fullPrompt = `${SYSTEM_PROMPT}

=== DOCUMENT CONTENT ===
${limitedContext || "⚠️ No document has been uploaded. Please upload a document first."}

=== USER QUESTION ===
${question}

=== RESPONSE ===
Provide a detailed answer based on the document above:`;

    // Call Gemini API
    const result = await model.generateContent(fullPrompt);
    const response = result.response.text();

    console.log("✅ Gemini API Response received");
    return response || "No response generated";
  } catch (error) {
    console.error("🔴 Gemini AI Error:", error.message);
    
    // Better error messages
    if (error.message.includes("API key") || error.message.includes("authentication")) {
      return "❌ Invalid Gemini API key. Please check your .env file.";
    }
    
    if (error.message.includes("429") || error.message.includes("quota")) {
      return "⏳ API quota exceeded. Please wait before trying again.";
    }
    
    if (error.message.includes("PERMISSION_DENIED") || error.message.includes("403")) {
      return "❌ Permission denied. Please verify your Gemini API key.";
    }
    
    if (error.message.includes("network") || error.message.includes("ECONNREFUSED")) {
      return "❌ Network error. Please check your internet connection.";
    }
    
    return `❌ AI Error: ${error.message}`;
  }
};