import express from "express";
import multer from "multer";
import fs from "fs";
import File from "./file.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  const filePath = req.file.path;

  // Read file content
  const content = fs.readFileSync(filePath, "utf-8");

  // Save in DB
  const file = new File({
    filename: req.file.originalname,
    content,
  });

  await file.save();

  res.json({ message: "File uploaded successfully" });
});

export default router;