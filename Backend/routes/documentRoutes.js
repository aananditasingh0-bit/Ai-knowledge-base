import express from "express";
import {
  processDocumentFromJSON,
  getDocument,
  getAllDocuments,
  addTopicsToDocument,
  deleteDocument,
} from "../controllers/documentController.js";

const router = express.Router();

// Process document from JSON
router.post("/process", processDocumentFromJSON);

// Get document by ID
router.get("/:documentId", getDocument);

// Get all documents
router.get("/", getAllDocuments);

// Add topics to document
router.post("/:documentId/topics/add", addTopicsToDocument);

// Delete document
router.delete("/:documentId", deleteDocument);

export default router;
