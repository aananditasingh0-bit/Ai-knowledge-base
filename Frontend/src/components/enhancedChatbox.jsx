import React, { useState, useRef, useEffect } from "react";
import MessageBubble from "./msgbubble";
import { askQuestion, semanticSearch } from "../api";

const EnhancedChatBox = ({ 
  currentChatId, 
  currentMessages = [], 
  onAddChat, 
  onUpdateChat 
}) => {
  const [messages, setMessages] = useState(currentMessages);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [currentTopics, setCurrentTopics] = useState([]);
  const [currentSummary, setCurrentSummary] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [useSemanticSearch, setUseSemanticSearch] = useState(true);
  const [manualTopics, setManualTopics] = useState([]);
  const [newTopic, setNewTopic] = useState("");
  const [firstOpen, setFirstOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const messagesEndRef = useRef(null);

  // Handle window resize for responsive design
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load messages from currentMessages prop when chat changes
  useEffect(() => {
    setMessages(currentMessages);
    setFirstOpen(currentMessages.length === 0);
  }, [currentChatId, currentMessages]);

  // Note: We're handling message saving in handleSend, so we don't need auto-save here

  useEffect(() => {
    // Show welcome message on first open
    if (isOpen && firstOpen && messages.length === 0) {
      setMessages([
        {
          text: "👋 Welcome to AI Knowledge Base!\n\n📝 Steps to get started:\n1. Go back and upload a document from the 'Upload Documents' section\n2. Come back here and ask questions about your document\n3. I'll provide answers with automatic summaries and topic tagging\n\n✨ Features:\n• 💬 Chat with your documents\n• 📝 Auto-summarization\n• 🔗 Topic linking\n• 🔍 Semantic search",
          sender: "bot",
          isGuide: true
        }
      ]);
      setFirstOpen(false);
    }
  }, [isOpen, firstOpen, messages.length]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { text: input, sender: "user" };
    const currentInput = input;
    setInput("");
    setLoading(true);

    // Track if we're creating a new chat
    const isNewChat = !currentChatId;

    // Filter out welcome/guide messages before saving
    const messagesToSave = messages.filter(m => !m.isGuide);

    // Add user message to local state (including welcome message if visible)
    const messagesWithUser = [...messages, userMessage];
    setMessages(messagesWithUser);

    // Messages to save: exclude guide messages
    const messagesToSaveWithUser = [...messagesToSave, userMessage];

    try {
      const res = await askQuestion(currentInput, manualTopics, useSemanticSearch);
      const data = res.data;

      // Check if response contains an error
      if (data.error) {
        const botMessage = {
          text: `⚠️ ${data.error}\n\n${data.message || data.details || ""}`,
          sender: "bot",
          isError: true,
        };
        const finalMessagesUI = [...messagesWithUser, botMessage];
        setMessages(finalMessagesUI);

        // Save only non-guide messages
        const finalMessagesSave = [...messagesToSaveWithUser, botMessage];
        if (isNewChat) {
          onAddChat(finalMessagesSave);
        } else {
          onUpdateChat(finalMessagesSave);
        }
      } else {
        const botMessage = {
          text: data.reply || "No response",
          sender: "bot",
          summary: data.summary,
          topics: data.topics,
          searchResults: data.searchResults,
          chatId: data.chatId,
        };
        const finalMessagesUI = [...messagesWithUser, botMessage];
        setMessages(finalMessagesUI);

        // Save only non-guide messages
        const finalMessagesSave = [...messagesToSaveWithUser, botMessage];
        if (isNewChat) {
          onAddChat(finalMessagesSave);
        } else {
          onUpdateChat(finalMessagesSave);
        }

        // Update topics and summaries for display
        if (data.topics) {
          setCurrentTopics(data.topics);
          setShowTopics(true);
        }
        if (data.summary) {
          setCurrentSummary(data.summary);
          setShowSummary(true);
        }
        if (data.searchResults) {
          setSearchResults(data.searchResults.results || []);
          setShowSearchResults(true);
        }
      }
    } catch (error) {
      console.error("Chat error:", error);

      // Get specific error message
      const errorMsg =
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Unable to connect to backend. Please check if the server is running.";

      const botMessage = {
        text: `❌ ${errorMsg}`,
        sender: "bot",
        isError: true,
      };
      const finalMessagesUI = [...messagesWithUser, botMessage];
      setMessages(finalMessagesUI);

      // Save only non-guide messages
      const finalMessagesSave = [...messagesToSaveWithUser, botMessage];
      if (isNewChat) {
        onAddChat(finalMessagesSave);
      } else {
        onUpdateChat(finalMessagesSave);
      }
    } finally {
      setLoading(false);
    }
  };

  const performSearch = async () => {
    if (!input.trim()) return;
    setLoading(true);

    try {
      const res = await semanticSearch(input);
      setSearchResults(res.data.results || []);
      setShowSearchResults(true);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setLoading(false);
    }
  };

  const addTopic = () => {
    if (newTopic.trim()) {
      setManualTopics([...manualTopics, newTopic]);
      setNewTopic("");
    }
  };

  const removeTopic = (index) => {
    setManualTopics(manualTopics.filter((_, i) => i !== index));
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: isOpen ? (isMobile ? "0" : "20px") : (isMobile ? "80px" : "30px"),
        right: isOpen ? (isMobile ? "0" : "30px") : (isMobile ? "16px" : "30px"),
        width: isOpen ? (isMobile ? "100%" : "520px") : "70px",
        height: isOpen ? (isMobile ? "100vh" : "700px") : "70px",
        maxHeight: isOpen ? (isMobile ? "100vh" : "700px") : "70px",
        maxWidth: isOpen ? (isMobile ? "100vw" : "520px") : "70px",
        background: isOpen
          ? "linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.98) 100%)"
          : "linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)",
        borderRadius: isMobile && isOpen ? "0" : "16px",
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
        style={{
          background: isOpen
            ? "linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(167, 139, 250, 0.1) 100%)"
            : "transparent",
          padding: isOpen ? (isMobile ? "14px 16px" : "12px 16px") : "0",
          fontWeight: "600",
          cursor: "pointer",
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: isOpen ? "space-between" : "center",
          height: isOpen ? (isMobile ? "56px" : "auto") : "70px",
          borderBottom: isOpen ? "1px solid rgba(99, 102, 241, 0.2)" : "none",
          transition: "all 0.4s ease",
          fontSize: isOpen ? (isMobile ? "0.95em" : "1.05em") : "1.5em",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
        onClick={() => !isOpen && setIsOpen(true)}
      >
        <div style={{ flex: 1, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
          <div style={{ flex: 1 }}>
            {isOpen ? "🤖 AI Knowledge Assistant" : "💬"}
          </div>
        </div>
        {isOpen && (
          <div style={{ display: "flex", gap: "8px", marginLeft: "12px" }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsOpen(false);
              }}
              title="Close"
              style={{
                background: "rgba(239, 68, 68, 0.3)",
                border: "none",
                color: "#fca5a5",
                borderRadius: "6px",
                padding: "6px 10px",
                cursor: "pointer",
                fontSize: "0.9em",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "32px",
                height: "32px",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "rgba(239, 68, 68, 0.5)";
                e.target.style.color = "#fca5a5";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "rgba(239, 68, 68, 0.3)";
                e.target.style.color = "#fca5a5";
              }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {isOpen && (
        <>
          {/* Options Bar */}
          <div
            style={{
              display: "flex",
              gap: isMobile ? "6px" : "8px",
              padding: isMobile ? "8px 12px" : "10px 16px",
              backgroundColor: "rgba(15, 23, 42, 0.5)",
              borderBottom: "1px solid rgba(99, 102, 241, 0.2)",
              overflowX: "auto",
              fontSize: isMobile ? "0.7em" : "0.8em",
            }}
          >
            <button
              onClick={() => setUseSemanticSearch(!useSemanticSearch)}
              style={{
                padding: isMobile ? "4px 8px" : "6px 12px",
                borderRadius: "6px",
                border: "1px solid " + (useSemanticSearch ? "#6366f1" : "rgba(99, 102, 241, 0.3)"),
                backgroundColor: useSemanticSearch ? "rgba(99, 102, 241, 0.2)" : "transparent",
                color: "#cbd5e1",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                fontSize: "inherit",
              }}
            >
              {useSemanticSearch ? "✓" : "○"} {isMobile ? "Search" : "Semantic Search"}
            </button>
          </div>

          {/* Manual Topics Section */}
          <div
            style={{
              padding: isMobile ? "10px 12px" : "12px 16px",
              backgroundColor: "rgba(99, 102, 241, 0.05)",
              borderBottom: "1px solid rgba(99, 102, 241, 0.1)",
              fontSize: isMobile ? "0.75em" : "0.85em",
            }}
          >
            <div style={{ color: "#a78bfa", fontWeight: "600", marginBottom: "8px" }}>
              Topics: ({manualTopics.length})
            </div>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "8px" }}>
              {manualTopics.map((topic, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "rgba(167, 139, 250, 0.2)",
                    color: "#a78bfa",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  #{topic}
                  <button
                    onClick={() => removeTopic(idx)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#a78bfa",
                      cursor: "pointer",
                      fontSize: "0.9em",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <input
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTopic()}
                placeholder="Add topic..."
                style={{
                  flex: 1,
                  padding: "6px 10px",
                  borderRadius: "4px",
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                  backgroundColor: "rgba(15, 23, 42, 0.5)",
                  color: "#e2e8f0",
                  fontSize: "0.85em",
                  outline: "none",
                }}
              />
              <button
                onClick={addTopic}
                style={{
                  padding: "6px 12px",
                  backgroundColor: "#6366f1",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "0.85em",
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div
            style={{
              flex: 1,
              padding: isMobile ? "12px" : "16px",
              backgroundColor: "transparent",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              minHeight: 0,
            }}
          >
            {messages.length === 0 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  color: "#94a3b8",
                  textAlign: "center",
                  fontSize: "0.9em",
                  padding: "20px",
                }}
              >
                <div>
                  <div style={{ fontSize: "2em", marginBottom: "8px" }}>👋</div>
                  <div>Start a conversation. Upload a document and ask questions!</div>
                  <div style={{ fontSize: "0.85em", marginTop: "8px", color: "#64748b" }}>
                    ✨ Uses semantic search, summaries, and topic linking
                  </div>
                </div>
              </div>
            )}
            {messages.map((msg, index) => (
              <div key={index}>
                <MessageBubble message={msg} />
                {msg.summary && (
                  <div
                    style={{
                      marginTop: "8px",
                      padding: "10px 12px",
                      backgroundColor: "rgba(167, 139, 250, 0.1)",
                      borderLeft: "3px solid #a78bfa",
                      borderRadius: "4px",
                      fontSize: "0.85em",
                      color: "#cbd5e1",
                      maxWidth: "95%",
                    }}
                  >
                    <strong style={{ color: "#a78bfa" }}>📝 Summary:</strong> {msg.summary}
                  </div>
                )}
                {msg.topics && msg.topics.length > 0 && (
                  <div style={{ marginTop: "8px", fontSize: "0.8em", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {msg.topics.slice(0, 3).map((topic, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: "rgba(99, 102, 241, 0.2)",
                          color: "#6366f1",
                          padding: "4px 10px",
                          borderRadius: "4px",
                        }}
                      >
                        #{topic.topic || topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px",
                  backgroundColor: "rgba(99, 102, 241, 0.1)",
                  borderRadius: "8px",
                  color: "#cbd5e1",
                  fontSize: "0.9em",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#6366f1",
                    animation: "pulse 1.5s ease-in-out infinite",
                  }}
                />
                Processing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div
            style={{
              display: "flex",
              gap: isMobile ? "8px" : "10px",
              padding: isMobile ? "12px" : "14px 16px",
              backgroundColor: "rgba(15, 23, 42, 0.3)",
              borderTop: "1px solid rgba(99, 102, 241, 0.2)",
            }}
          >
            <input
              type="text"
              value={input}
              placeholder="Ask about your document..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
              style={{
                flex: 1,
                padding: isMobile ? "8px 10px" : "10px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                backgroundColor: "rgba(15, 23, 42, 0.5)",
                color: "#e2e8f0",
                outline: "none",
                fontSize: isMobile ? "0.85em" : "0.9em",
                transition: "all 0.3s ease",
                opacity: loading ? 0.6 : 1,
                minWidth: 0,
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              title="Send message"
              style={{
                backgroundColor: loading ? "rgba(99, 102, 241, 0.5)" : "linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: isMobile ? "8px 10px" : "10px 14px",
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "600",
                fontSize: isMobile ? "0.95em" : "0.85em",
                transition: "all 0.3s ease",
                opacity: loading ? 0.6 : 1,
                minWidth: isMobile ? "40px" : "auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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

export default EnhancedChatBox;
