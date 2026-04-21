import fs from "fs";
import path from "path";

export const handleFileUpload = (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Store file metadata (don't force UTF-8 read for binary files)
    const fileInfo = {
      filename: file.originalname || file.filename,
      path: file.path,
      size: file.size,
      mimetype: file.mimetype,
    };

    // Store globally (simple approach)
    global.fileData = fileInfo;

    res.json({ message: "File uploaded and processed successfully", file: fileInfo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};