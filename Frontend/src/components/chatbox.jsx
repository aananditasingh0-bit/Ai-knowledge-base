import React, { useState, useRef, useEffect } from "react";
import MessageBubble from "./msgbubble";

const ChatBox = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const newMessages = [...messages, { text: input, sender: "user" }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: input }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { text: data.answer || "No response", sender: "bot" },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { text: "Error connecting to backend. Please try again.", sender: "bot" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: isOpen ? "20px" : "30px",
        right: "30px",
        width: isOpen ? "420px" : "70px",
        height: isOpen ? "600px" : "70px",
        background: isOpen 
          ? "linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.95) 100%)"
          : "linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)",
        borderRadius: "16px",
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        border: isOpen ? "1px solid rgba(99, 102, 241, 0.3)" : "none",
        backdropFilter: isOpen ? "blur(20px)" : "none",
      }}
    >
      {/* Header */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: isOpen 
            ? "linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(167, 139, 250, 0.1) 100%)"
            : "transparent",
          color: "#fff",
          padding: isOpen ? "16px 20px" : "0",
          fontWeight: "600",
          cursor: "pointer",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: isOpen ? "auto" : "70px",
          borderBottom: isOpen ? "1px solid rgba(99, 102, 241, 0.2)" : "none",
          transition: "all 0.4s ease",
          fontSize: isOpen ? "1.05em" : "1.5em",
        }}
      >
        {isOpen ? "💬 AI Assistant" : "💬"}
      </div>

      {isOpen && (
        <>
          {/* Messages Container */}
          <div
            style={{
              flex: 1,
              padding: "16px",
              backgroundColor: "transparent",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.length === 0 && (
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                color: "#94a3b8",
                textAlign: "center",
                fontSize: "0.9em",
                padding: "20px",
              }}>
                <div>
                  <div style={{ fontSize: "2em", marginBottom: "8px" }}>👋</div>
                  <div>Start a conversation. Ask me anything about your documents!</div>
                </div>
              </div>
            )}
            {messages.map((msg, index) => (
              <MessageBubble key={index} message={msg} />
            ))}
            {loading && (
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px",
                backgroundColor: "rgba(99, 102, 241, 0.1)",
                borderRadius: "8px",
                color: "#cbd5e1",
                fontSize: "0.9em",
              }}>
                <div style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#6366f1",
                  animation: "pulse 1.5s ease-in-out infinite",
                }} />
                AI is thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              padding: "14px 16px",
              backgroundColor: "rgba(15, 23, 42, 0.3)",
              borderTop: "1px solid rgba(99, 102, 241, 0.2)",
            }}
          >
            <input
              type="text"
              value={input}
              placeholder="Type your message..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                backgroundColor: "rgba(15, 23, 42, 0.5)",
                color: "#e2e8f0",
                outline: "none",
                fontSize: "0.9em",
                transition: "all 0.3s ease",
                opacity: loading ? 0.6 : 1,
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              style={{
                backgroundColor: loading ? "rgba(99, 102, 241, 0.5)" : "linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 14px",
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "600",
                fontSize: "0.85em",
                transition: "all 0.3s ease",
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? "⟳" : "↗"}  
            </button>
          </div>
        </>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default ChatBox;