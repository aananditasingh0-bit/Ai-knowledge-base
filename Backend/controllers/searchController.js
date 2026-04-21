import { 
  performSemanticSearch, 
  getSearchIndexStats,
  isSearchIndexInitialized 
} from "../services/semanticSearchService.js";

// Perform semantic search
export const semanticSearch = async (req, res) => {
  try {
    const { query, topK = 3 } = req.body;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    if (!isSearchIndexInitialized()) {
      return res.status(400).json({ error: "No document loaded. Please upload a document first." });
    }

    const results = await performSemanticSearch(query, topK);

    res.json({
      success: true,
      query,
      results: results.results,
      resultCount: results.count,
    });
  } catch (error) {
    console.error("❌ Semantic Search Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Get search index statistics
export const getSearchStats = async (req, res) => {
  try {
    const stats = getSearchIndexStats();

    res.json({
      success: true,
      stats,
    });
  } catch (error) {
    console.error("❌ Get Search Stats Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Check if search index is ready
export const checkSearchStatus = async (req, res) => {
  try {
    const isReady = isSearchIndexInitialized();
    const stats = getSearchIndexStats();

    res.json({
      isReady,
      stats,
    });
  } catch (error) {
    console.error("❌ Check Search Status Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};
