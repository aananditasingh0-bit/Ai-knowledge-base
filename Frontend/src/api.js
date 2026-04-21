import axios from "axios";

// Get the backend URL - use local IP for network access, fallback to localhost for dev
const getBackendURL = () => {
  // Check if running on local network
  if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    return `http://${window.location.hostname}:5000`;
  }
  return "http://localhost:5000";
};

const API = axios.create({
  baseURL: getBackendURL(), // Dynamic backend URL
});

// ============ UPLOAD ============
export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return API.post("/api/upload", formData);
};

// ============ CHAT ============
// Chat with semantic search, summarization, and topic linking
export const askQuestion = (message, manualTopics = [], useSemanticSearch = true) => {
  return API.post("/api/chat", { 
    message, 
    manualTopics,
    useSemantricSearch: useSemanticSearch 
  });
};

// Get chat history
export const getChatHistory = () => {
  return API.get("/api/chat/history");
};

// Search chats by topic
export const searchChatsByTopic = (topic) => {
  return API.get("/api/chat/search/topic", { params: { topic } });
};

// Delete chat record
export const deleteChatRecord = (chatId) => {
  return API.delete(`/api/chat/${chatId}`);
};

// ============ DOCUMENTS ============
// Process document with auto-summarization
export const processDocument = (content, fileName, manualTopics = []) => {
  console.log("📤 Sending to /api/documents/process");
  return API.post("/api/documents/process", {
    content,
    fileName,
    manualTopics
  });
};

// Get document by ID
export const getDocument = (documentId) => {
  return API.get(`/api/documents/${documentId}`);
};

// Get all documents
export const getAllDocuments = () => {
  return API.get("/api/documents/");
};

// Add topics to document
export const addTopicsToDocument = (documentId, topics) => {
  return API.post(`/api/documents/${documentId}/topics/add`, { topics });
};

// Delete document
export const deleteDocument = (documentId) => {
  return API.delete(`/api/documents/${documentId}`);
};

// ============ SEMANTIC SEARCH ============
// Perform semantic search within current document
export const semanticSearch = (query, topK = 3) => {
  return API.post("/api/search", { query, topK });
};

// Get search statistics
export const getSearchStats = () => {
  return API.get("/api/search/stats");
};

// Check if search index is ready
export const checkSearchStatus = () => {
  return API.get("/api/search/status");
};

export default API;