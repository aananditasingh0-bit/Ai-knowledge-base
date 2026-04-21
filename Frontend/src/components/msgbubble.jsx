 import React from "react";

const MessageBubble = ({ message }) => {
  const isUser = message.sender === "user";
  const isError = message.isError;
  const isGuide = message.isGuide;

  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: "8px",
    }}>
      <div
        style={{
          maxWidth: "85%",
          padding: "10px 14px",
          borderRadius: isUser ? "12px 2px 12px 12px" : "2px 12px 12px 12px",
          background: isUser
            ? "linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)"
            : isError
            ? "rgba(239, 68, 68, 0.15)"
            : isGuide
            ? "linear-gradient(135deg, rgba(167, 139, 250, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)"
            : "rgba(99, 102, 241, 0.15)",
          color: isUser ? "#ffffff" : isError ? "#fca5a5" : "#e2e8f0",
          fontSize: "0.95em",
          lineHeight: "1.4",
          wordWrap: "break-word",
          border: isUser 
            ? "none" 
            : isError 
            ? "1px solid rgba(239, 68, 68, 0.3)" 
            : isGuide
            ? "1px solid rgba(167, 139, 250, 0.3)"
            : "1px solid rgba(99, 102, 241, 0.2)",
          boxShadow: isUser ? "0 4px 12px rgba(99, 102, 241, 0.3)" : "none",
          whiteSpace: "pre-wrap",
        }}
      >
        {message.text}
      </div>
    </div>
  );
};

export default MessageBubble;