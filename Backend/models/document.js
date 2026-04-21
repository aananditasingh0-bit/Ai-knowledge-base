import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  fileName: String,
  fileSize: Number,
  fileType: String,
  
  // Content and summaries
  content: String,
  summary: String,
  summaryBrief: String,
  summaryDetailed: String,
  
  // Topics
  topics: [{
    name: String,
    relevance: Number,
    description: String,
    automatic: Boolean,
  }],
  
  // Topic links
  topicLinks: [{
    source: String,
    target: String,
    relationship: String,
  }],
  
  // Semantic search metadata
  contentSize: Number,
  chunksCount: Number,
  
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
  
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Document", documentSchema);
