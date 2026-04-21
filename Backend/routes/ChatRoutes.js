import express from "express";
import {
  handleChat,
  getChatHistory,
  searchByTopic,
  deleteChat,
} from "../controllers/chatController.js";

const router = express.Router();

// Chat with semantic search, summarization, and topic linking
router.post("/", handleChat);

// Get chat history
router.get("/history", getChatHistory);

// Search chats by topic
router.get("/search/topic", searchByTopic);

// Delete specific chat
router.delete("/:chatId", deleteChat);

export default router; // 🔥 THIS LINE IS REQUIRED