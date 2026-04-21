import React, { useState } from "react";
import { processDocument } from "../api";

const FileUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [documentInfo, setDocumentInfo] = useState(null);
  const [error, setError] = useState("");

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setUploadStatus("📤 Reading file...");
    setError("");

    try {
      console.log("📄 File selected:", file.name);
      console.log("📄 File size:", file.size);

      // Check file type - only allow .txt and .md
      if (!file.name.endsWith(".txt") && !file.name.endsWith(".md")) {
        setError("❌ Only .txt and .md files are supported");
        setUploading(false);
        return;
      }

      // Read file as text
      const content = await file.text();
      const fileName = file.name;

      if (!content || content.length === 0) {
        setError("❌ File appears to be empty");
        setUploading(false);
        return;
      }

      console.log("✅ File read:", content.length, "characters");
      setUploadStatus("⚙️ Processing document...");
      console.log("📤 Sending to backend - fileName:", fileName);

      // Send to backend
      const res = await processDocument(content, fileName, []);
      const data = res.data;

      console.log("📦 API Response:", data);
      console.log("📋 Summary:", data.document?.summary);

      if (data.success) {
        setDocumentInfo(data.document);
        setUploadStatus("✅ Document processed successfully!");
        setTimeout(() => setUploadStatus(""), 5000);
      } else {
        setError(data.error || "Processing failed");
      }
    } catch (error) {
      console.error("❌ Error processing file:", error);
      setError("❌ Error processing file: " + error.message);
      setUploadStatus("");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label style={{
        display: "block",
        marginBottom: "15px",
        fontWeight: "500",
        color: "#f1f5f9",
        fontSize: "0.95em",
      }}>
        Select a document to upload:
      </label>
      <input
        type="file"
        onChange={handleFileUpload}
        disabled={uploading}
        accept=".txt,.md"
        style={{
          padding: "12px 16px",
          border: "2px solid rgba(99, 102, 241, 0.4)",
          borderRadius: "8px",
          cursor: uploading ? "not-allowed" : "pointer",
          backgroundColor: "rgba(15, 23, 42, 0.5)",
          color: "#cbd5e1",
          fontSize: "0.95em",
          transition: "all 0.3s ease",
          width: "100%",
          opacity: uploading ? 0.6 : 1,
        }}
      />
      
      <div style={{ marginTop: "8px", fontSize: "0.85em", color: "#94a3b8" }}>
        💡 Supported formats: .txt, .md
      </div>

      {/* Status Messages */}
      {uploadStatus && (
        <div style={{
          marginTop: "12px",
          padding: "12px 14px",
          borderRadius: "6px",
          backgroundColor: uploadStatus.includes("✅")
            ? "rgba(34, 197, 94, 0.15)"
            : "rgba(99, 102, 241, 0.15)",
          color: uploadStatus.includes("✅") ? "#86efac" : "#a78bfa",
          fontSize: "0.9em",
          fontWeight: "500",
          border: `1px solid ${uploadStatus.includes("✅") ? "rgba(34, 197, 94, 0.3)" : "rgba(99, 102, 241, 0.3)"}`,
        }}>
          {uploadStatus}
        </div>
      )}

      {error && (
        <div style={{
          marginTop: "12px",
          padding: "12px 14px",
          borderRadius: "6px",
          backgroundColor: "rgba(239, 68, 68, 0.15)",
          color: "#fca5a5",
          fontSize: "0.9em",
          fontWeight: "500",
          border: "1px solid rgba(239, 68, 68, 0.3)",
        }}>
          ❌ {error}
        </div>
      )}

      {/* Document Summary Section */}
      {documentInfo && (
        <div
          style={{
            marginTop: "24px",
            padding: "20px",
            backgroundColor: "rgba(34, 197, 94, 0.1)",
            border: "1px solid rgba(34, 197, 94, 0.3)",
            borderRadius: "8px",
          }}
        >
          <h3 style={{ color: "#86efac", marginBottom: "20px", fontSize: "1.1em", fontWeight: "600" }}>
            📚 Summary
          </h3>

          <div
            style={{
              padding: "16px",
              backgroundColor: "rgba(34, 197, 94, 0.05)",
              border: "1px solid rgba(34, 197, 94, 0.3)",
              borderRadius: "6px",
              color: "#cbd5e1",
              fontSize: "0.9em",
              lineHeight: "1.8",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              marginBottom: "16px",
            }}
          >
            {documentInfo.summary ? (
              documentInfo.summary
            ) : (
              <div style={{ color: "#f87171" }}>
                No summary available. Please try uploading again.
              </div>
            )}
          </div>

          <div style={{ marginTop: "16px", fontSize: "0.85em", color: "#64748b" }}>
            💡 Open the chat widget to ask questions about this document!
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;