import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Extract topics automatically - OPTIMIZED FOR FREE TIER
export const extractTopicsAutomatic = async (text, numberOfTopics = 3) => {
  try {
    console.log("🔄 Extracting topics...");

    // For free tier: use shorter text and simpler prompt
    const shortText = text.substring(0, 1500); // Limit to 1500 chars
    
    const prompt = `Extract ${numberOfTopics} key topics from this text as a JSON array.
Format: [{"topic": "name", "relevance": 0.9}]

Text: ${shortText}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Parse JSON from response
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const topics = JSON.parse(jsonMatch[0]);
      console.log(`✅ Extracted ${topics.length} topics`);
      return topics;
    }

    return [];
  } catch (error) {
    console.error("❌ Auto Topic Extraction Error:", error.message);
    // Return fallback topics instead of throwing
    return [
      { topic: "Document Content", relevance: 0.8 },
      { topic: "Information", relevance: 0.7 }
    ];
  }
};

// Link related documents or content to topics
export const linkTopics = (topics, content) => {
  try {
    const linkedData = {
      content: content,
      topics: topics,
      linkedAt: new Date(),
      linkedTopicCount: topics.length,
    };

    return linkedData;
  } catch (error) {
    console.error("❌ Topic Linking Error:", error.message);
    throw error;
  }
};

// Categorize text into predefined topics - LIGHTWEIGHT
export const categorizeToPredefinedTopics = async (text, predefinedTopics) => {
  try {
    // For free tier: skip API call, just return empty
    console.log("⏭️ Skipping categorization for free tier");
    return { topics: [] };
  } catch (error) {
    console.error("❌ Categorization Error:", error.message);
    return { topics: [] };
  }
};

// Suggest links between topics - SKIPPED FOR FREE TIER
export const suggestTopicLinks = async (topics) => {
  try {
    console.log("⏭️ Skipping topic link suggestions (free tier optimization)");
    
    // For free tier: return empty links to save API calls
    // This feature is nice-to-have, not essential
    return { links: [] };
  } catch (error) {
    console.error("❌ Topic Link Suggestion Error:", error.message);
    return { links: [] };
  }
};

// Add manual topics to content
export const addManualTopics = (content, manualTopics) => {
  try {
    const topics = Array.isArray(manualTopics) ? manualTopics : [manualTopics];

    return {
      content: content,
      manualTopics: topics,
      addedAt: new Date(),
      topicCount: topics.length,
    };
  } catch (error) {
    console.error("❌ Add Manual Topics Error:", error.message);
    throw error;
  }
};

// Merge automatic and manual topics
export const mergeTopics = (automaticTopics, manualTopics = []) => {
  try {
    const autoNames = automaticTopics.map(t => t.topic?.toLowerCase() || t.toLowerCase());
    const manualNames = manualTopics.map(t => t.toLowerCase());

    // Remove duplicates
    const mergedTopics = [
      ...automaticTopics,
      ...manualTopics.filter(
        m => !autoNames.includes(m.toLowerCase() || m)
      ),
    ];

    console.log(`✅ Merged topics: ${mergedTopics.length} total`);
    return {
      topics: mergedTopics,
      automaticCount: automaticTopics.length,
      manualCount: manualTopics.length,
    };
  } catch (error) {
    console.error("❌ Topic Merge Error:", error.message);
    throw error;
  }
};

// Get topic statistics
export const getTopicStats = (topics) => {
  try {
    const stats = {
      totalTopics: topics.length,
      averageRelevance:
        topics.reduce((sum, t) => sum + (t.relevance || 0), 0) / topics.length || 0,
      topics: topics.map(t => ({
        name: t.topic || t,
        relevance: t.relevance || "N/A",
      })),
    };

    return stats;
  } catch (error) {
    console.error("❌ Topic Stats Error:", error.message);
    throw error;
  }
};
