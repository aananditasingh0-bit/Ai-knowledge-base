import { generateEmbedding, cosineSimilarity } from "./embeddingService.js";

// In-memory FAISS-like implementation for semantic search
class SemanticSearchIndex {
  constructor() {
    this.documents = [];
    this.embeddings = [];
    this.metadata = [];
  }

  // Add documents to the index
  async addDocuments(texts, metadataArray = []) {
    try {
      console.log(`🔄 Adding ${texts.length} documents to semantic search index...`);

      for (let i = 0; i < texts.length; i++) {
        const embedding = await generateEmbedding(texts[i]);
        this.documents.push(texts[i]);
        this.embeddings.push(embedding);
        this.metadata.push(metadataArray[i] || { index: i });
      }

      console.log(`✅ Added ${texts.length} documents to index`);
      return true;
    } catch (error) {
      console.error("❌ Error adding documents:", error.message);
      throw error;
    }
  }

  // Search for similar documents
  async search(query, topK = 5) {
    try {
      if (this.documents.length === 0) {
        return [];
      }

      console.log(`🔍 Searching for: "${query.substring(0, 50)}..."`);

      const queryEmbedding = await generateEmbedding(query);
      const scores = this.embeddings.map((docEmbedding, idx) => ({
        score: cosineSimilarity(queryEmbedding, docEmbedding),
        index: idx,
        text: this.documents[idx],
        metadata: this.metadata[idx],
      }));

      // Sort by similarity score and return top K
      const results = scores
        .sort((a, b) => b.score - a.score)
        .slice(0, topK)
        .filter(r => r.score > 0.3); // Filter by relevance threshold

      console.log(`✅ Found ${results.length} relevant documents`);
      return results;
    } catch (error) {
      console.error("❌ Search Error:", error.message);
      throw error;
    }
  }

  // Clear the index
  clear() {
    this.documents = [];
    this.embeddings = [];
    this.metadata = [];
  }

  // Get index size
  size() {
    return this.documents.length;
  }
}

// Create a global search index instance for current document
let currentSearchIndex = new SemanticSearchIndex();

// Initialize search index with document content
export const initializeSearchIndex = async (documentText, chunkSize = 2000) => {
  try {
    console.log("🔄 Initializing semantic search index with larger chunks to save embeddings...");

    // Clear previous index
    currentSearchIndex.clear();

    // OPTIMIZATION: Use larger chunks (2000 chars instead of 500) to reduce embedding API calls
    // For a 10KB document: 500 chars = 20 embeddings vs 2000 chars = 5 embeddings
    const chunks = [];
    for (let i = 0; i < documentText.length; i += chunkSize) {
      chunks.push(documentText.substring(i, i + chunkSize));
    }

    // Add chunks to index
    await currentSearchIndex.addDocuments(chunks);
    console.log(`✅ Search index initialized with ${chunks.length} chunks (chunk size: ${chunkSize} chars)`);

    return {
      success: true,
      chunksCount: chunks.length,
      documentSize: documentText.length,
    };
  } catch (error) {
    console.error("❌ Search Index Initialization Error:", error.message);
    throw error;
  }
};

// Perform semantic search
export const performSemanticSearch = async (query, topK = 3) => {
  try {
    const results = await currentSearchIndex.search(query, topK);

    return {
      query,
      results: results.map(r => ({
        snippet: r.text.substring(0, 200) + "...",
        fullText: r.text,
        relevanceScore: (r.score * 100).toFixed(2) + "%",
        metadata: r.metadata,
      })),
      count: results.length,
    };
  } catch (error) {
    console.error("❌ Semantic Search Error:", error.message);
    throw error;
  }
};

// Get current search context from top results
export const getSearchContext = async (query, topK = 3) => {
  try {
    const searchResults = await currentSearchIndex.search(query, topK);

    if (searchResults.length === 0) {
      return null;
    }

    // Combine top results as context
    const context = searchResults
      .map(r => r.text)
      .join("\n\n---\n\n");

    return {
      context,
      sourceCount: searchResults.length,
      relevance: searchResults[0].score,
    };
  } catch (error) {
    console.error("❌ Get Search Context Error:", error.message);
    return null;
  }
};

// Check if search index is initialized
export const isSearchIndexInitialized = () => {
  return currentSearchIndex.size() > 0;
};

// Get search index stats
export const getSearchIndexStats = () => {
  return {
    documentsCount: currentSearchIndex.size(),
    isInitialized: currentSearchIndex.size() > 0,
  };
};
