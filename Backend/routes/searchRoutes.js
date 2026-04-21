import express from "express";
import {
  semanticSearch,
  getSearchStats,
  checkSearchStatus,
} from "../controllers/searchController.js";

const router = express.Router();

// Perform semantic search
router.post("/", semanticSearch);

// Get search statistics
router.get("/stats", getSearchStats);

// Check if search index is initialized
router.get("/status", checkSearchStatus);

export default router;
