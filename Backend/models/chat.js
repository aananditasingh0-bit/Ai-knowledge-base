import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  question: String,
  answer: String,
  
  // Summarization fields
  questionSummary: String,
  answerSummary: String,
  
  // Topic linking fields
  topics: [{
    name: String,
    relevance: Number,
    automatic: Boolean,
  }],
  
  // Semantic search results
  semanticSearchResults: [{
    snippet: String,
    relevanceScore: String,
  }],
  
  // Document reference (if from uploaded document)
  documentId: String,
  
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Chat", chatSchema);