import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate embeddings using Gemini API
export const generateEmbedding = async (text) => {
  try {
    const model = genAI.getGenerativeModel({ model: "embedding-001" });
    
    const result = await model.embedContent({
      content: {
        parts: [{ text: text }],
      },
    });

    return result.embedding.values;
  } catch (error) {
    console.error("❌ Embedding Service Error:", error.message);
    throw error;
  }
};

// Generate embeddings for multiple texts (batch processing)
export const generateBatchEmbeddings = async (texts) => {
  try {
    const model = genAI.getGenerativeModel({ model: "embedding-001" });
    
    const embeddings = await Promise.all(
      texts.map(text =>
        model.embedContent({
          content: {
            parts: [{ text: text }],
          },
        })
      )
    );

    return embeddings.map(e => e.embedding.values);
  } catch (error) {
    console.error("❌ Batch Embedding Service Error:", error.message);
    throw error;
  }
};

// Calculate cosine similarity between two embeddings
export const cosineSimilarity = (vecA, vecB) => {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));

  if (magnitudeA === 0 || magnitudeB === 0) return 0;
  return dotProduct / (magnitudeA * magnitudeB);
};
