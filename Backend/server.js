import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import uploadRoutes from "./routes/uploadRoutes.js";
import chatRoutes from "./routes/ChatRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import connectDB from "./config/db.js";

// Load env FIRST
dotenv.config();

connectDB();

console.log("🔑 Gemini API Key:", process.env.GEMINI_API_KEY ? "✅ Set" : "❌ Not Set");

const app = express();

// ===== FIRST MIDDLEWARE - LOG EVERYTHING =====
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const path = req.path;
  console.log(`\n🔵 [${timestamp}] ${method} ${url}`);
  console.log(`   Path: ${path}`);
  
  // Log response when it finishes
  const originalSend = res.send;
  res.send = function(data) {
    console.log(`   → Response: ${res.statusCode}`);
    return originalSend.call(this, data);
  };
  
  next();
});

app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Debug middleware - log ALL requests
app.use((req, res, next) => {
  console.log(`🔍 [${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (req.method === "POST") {
    console.log("   Content-Type:", req.get("content-type"));
    console.log("   Body keys:", Object.keys(req.body || {}).join(", ") || "empty");
  }
  next();
});

// ============ HEALTH CHECK ============
app.get('/health', (req, res) => {
  return res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
    environment: {
      geminiApiKey: process.env.GEMINI_API_KEY ? "✅ Set" : "❌ Not Set",
      nodeEnv: process.env.NODE_ENV || "development"
    },
    features: {
      chat: "✅ Available",
      documents: "✅ Available", 
      search: "✅ Available",
      summarization: "✅ Available",
      topicLinking: "✅ Available"
    }
  });
});

// ============ HOME ============
app.get('/', (req, res) => {
  return res.status(200).json({
    message: "The server is up and running",
    endpoints: {
      health: "GET /health - Server health check",
      chat: "POST /api/chat - Chat with documents",
      documents: "POST /api/documents/process - Process document",
      search: "POST /api/search - Semantic search"
    }
  });
});

// Routes
console.log("📍 Registering routes...");
app.use("/api/upload", uploadRoutes);
console.log("  ✅ /api/upload routes registered");
app.use("/api/chat", chatRoutes);
console.log("  ✅ /api/chat routes registered");
app.use("/api/documents", documentRoutes);
console.log("  ✅ /api/documents routes registered");
app.use("/api/search", searchRoutes);
console.log("  ✅ /api/search routes registered");

// 404 Handler - catch all unmatched routes
app.use((req, res) => {
  console.error(`❌ 404 - Route not found: ${req.method} ${req.path}`);
  console.error(`   Full URL: ${req.protocol}://${req.get('host')}${req.originalUrl}`);
  res.status(404).json({
    error: "Route not found",
    path: req.path,
    method: req.method,
    availableRoutes: [
      "GET /health",
      "GET /",
      "POST /api/documents/process",
      "POST /api/documents/process-text",
      "POST /api/chat",
      "GET /api/chat/history",
      "POST /api/upload"
    ]
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
  console.log(`Local access: http://localhost:${PORT}`);
  console.log(`Network access: Use your local IP address with port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});