import React, { useState, useEffect } from "react";
import EnhancedChatBox from "./components/enhancedChatbox";
import FileUpload from "./components/fileupload";
import Sidebar from "./components/sidebar";

function App() {
  const [chatHistory, setChatHistory] = useState([]);
  const [currentChatId, setCurrentChatId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Handle window resize for responsive design
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false); // Close sidebar on desktop
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load chat history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("chatHistory");
    if (saved) {
      setChatHistory(JSON.parse(saved));
    }
  }, []);

  // Save chat history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(chatHistory));
  }, [chatHistory]);

  // Add new chat to history
  const handleAddChat = (messages) => {
    const newChat = {
      id: Date.now().toString(),
      messages: messages,
      createdAt: new Date().toISOString(),
    };
    setChatHistory((prevHistory) => {
      const updatedHistory = [newChat, ...prevHistory];
      return updatedHistory;
    });
    setCurrentChatId(newChat.id);
  };

  // Update current chat messages
  const handleUpdateChat = (messages) => {
    setChatHistory((prevHistory) =>
      prevHistory.map((chat) =>
        chat.id === currentChatId ? { ...chat, messages, updatedAt: new Date().toISOString() } : chat
      )
    );
  };

  // Create a new chat
  const handleNewChat = () => {
    setCurrentChatId(null);
  };

  // Select a chat from history
  const handleSelectChat = (chatId) => {
    setCurrentChatId(chatId);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
      padding: isMobile ? "16px 12px" : "40px 20px",
      marginLeft: isMobile ? 0 : "260px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'",
      transition: "margin-left 0.3s ease",
      paddingTop: isMobile ? "60px" : "40px",
    }}>
      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{
            position: "fixed",
            top: "12px",
            left: "12px",
            zIndex: "10000",
            background: "rgba(99, 102, 241, 0.2)",
            border: "1px solid rgba(99, 102, 241, 0.4)",
            color: "#cbd5e1",
            borderRadius: "8px",
            padding: "10px 14px",
            cursor: "pointer",
            fontSize: "1.2em",
          }}
        >
          ☰
        </button>
      )}

      {/* Mobile Sidebar Overlay */}
      {isMobile && isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0, 0, 0, 0.5)",
            zIndex: "9998",
          }}
        />
      )}

      {/* Header */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto 40px",
        textAlign: "center",
        paddingBottom: isMobile ? "20px" : "40px",
        borderBottom: "1px solid rgba(99, 102, 241, 0.2)",
      }}>
        <h1 style={{
          fontSize: isMobile ? "1.8em" : "3.5em",
          fontWeight: "700",
          marginBottom: "12px",
          background: "linear-gradient(135deg, #6366f1 0%, #a78bfa 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          wordWrap: "break-word",
        }}>
          🤖 Enterprise AI Knowledge Base
        </h1>
        <p style={{
          fontSize: isMobile ? "0.85em" : "1.1em",
          color: "#cbd5e1",
          maxWidth: "600px",
          margin: "0 auto",
          fontWeight: "300",
          lineHeight: "1.5",
        }}>
          Next-generation document management with intelligent Q&A, semantic search, auto-summarization, and smart topic linking
        </p>
      </div>

      {/* Main Content */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: isMobile ? "20px" : "30px",
      }}>
        {/* Upload Section */}
        <div style={{
          background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(167, 139, 250, 0.05) 100%)",
          border: "1px solid rgba(99, 102, 241, 0.3)",
          borderRadius: "16px",
          padding: isMobile ? "24px 16px" : "40px",
          backdropFilter: "blur(10px)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
        }}>
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{
              fontSize: isMobile ? "1.3em" : "1.8em",
              fontWeight: "600",
              marginBottom: "10px",
              color: "#f1f5f9",
            }}>
              📤 Upload Documents
            </h2>
            <p style={{
              color: "#cbd5e1",
              fontSize: isMobile ? "0.85em" : "0.95em",
              fontWeight: "300",
              lineHeight: "1.5",
            }}>
              Add files to your knowledge base. Your documents will be automatically indexed, summarized, and analyzed for smart topic linking.
            </p>
          </div>
          <FileUpload />
        </div>

        {/* Features Section */}
        <div style={{
          marginTop: isMobile ? "24px" : "40px",
        }}>
          <h2 style={{
            fontSize: isMobile ? "1.5em" : "2em",
            fontWeight: "600",
            marginBottom: isMobile ? "20px" : "30px",
            color: "#f1f5f9",
            textAlign: "center",
          }}>
            ✨ Advanced Features
          </h2>
          
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(280px, 1fr))",
            gap: isMobile ? "16px" : "20px",
          }}>
            {/* Chat with Documents */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(167, 139, 250, 0.05) 100%)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: "12px",
              padding: isMobile ? "20px" : "24px",
              backdropFilter: "blur(10px)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(99, 102, 241, 0.2)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }
            }}>
              <div style={{ fontSize: "2em", marginBottom: "12px" }}>💬</div>
              <h3 style={{ color: "#a78bfa", marginBottom: "8px", fontSize: isMobile ? "1em" : "1.1em", fontWeight: "600" }}>Chat with Documents</h3>
              <p style={{ color: "#cbd5e1", fontSize: isMobile ? "0.85em" : "0.9em", fontWeight: "300", lineHeight: "1.5" }}>
                Ask natural language questions about your documents and get instant, accurate answers powered by AI.
              </p>
            </div>

            {/* Auto Summarization */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(167, 139, 250, 0.05) 100%)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: "12px",
              padding: isMobile ? "20px" : "24px",
              backdropFilter: "blur(10px)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(99, 102, 241, 0.2)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }
            }}>
              <div style={{ fontSize: "2em", marginBottom: "12px" }}>📝</div>
              <h3 style={{ color: "#a78bfa", marginBottom: "8px", fontSize: isMobile ? "1em" : "1.1em", fontWeight: "600" }}>Auto Summarization</h3>
              <p style={{ color: "#cbd5e1", fontSize: isMobile ? "0.85em" : "0.9em", fontWeight: "300", lineHeight: "1.5" }}>
                Automatic generation of brief and detailed summaries for documents and AI responses. Save time understanding content.
              </p>
            </div>

            {/* Topic Linking */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(167, 139, 250, 0.05) 100%)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: "12px",
              padding: isMobile ? "20px" : "24px",
              backdropFilter: "blur(10px)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(99, 102, 241, 0.2)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }
            }}>
              <div style={{ fontSize: "2em", marginBottom: "12px" }}>🔗</div>
              <h3 style={{ color: "#a78bfa", marginBottom: "8px", fontSize: isMobile ? "1em" : "1.1em", fontWeight: "600" }}>Topic Linking</h3>
              <p style={{ color: "#cbd5e1", fontSize: isMobile ? "0.85em" : "0.9em", fontWeight: "300", lineHeight: "1.5" }}>
                Automatic topic extraction plus manual topic tagging. Discover relationships between documents and concepts.
              </p>
            </div>

            {/* Semantic Search */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(167, 139, 250, 0.05) 100%)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: "12px",
              padding: "24px",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontSize: "2.5em", marginBottom: "12px" }}>🔍</div>
              <h3 style={{ color: "#a78bfa", marginBottom: "8px", fontSize: "1.1em", fontWeight: "600" }}>Semantic Search</h3>
              <p style={{ color: "#cbd5e1", fontSize: "0.9em", fontWeight: "300", lineHeight: "1.5" }}>
                Intelligent search that understands meaning, not just keywords. Find relevant content even with different wording.
              </p>
            </div>

            {/* Security */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(167, 139, 250, 0.05) 100%)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: "12px",
              padding: "24px",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontSize: "2.5em", marginBottom: "12px" }}>🔒</div>
              <h3 style={{ color: "#a78bfa", marginBottom: "8px", fontSize: "1.1em", fontWeight: "600" }}>Secure & Fast</h3>
              <p style={{ color: "#cbd5e1", fontSize: "0.9em", fontWeight: "300", lineHeight: "1.5" }}>
                Enterprise-grade security with instant processing. Your data stays private while you get powerful AI insights.
              </p>
            </div>

            {/* Real-time Stats */}
            <div style={{
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(167, 139, 250, 0.05) 100%)",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: "12px",
              padding: "24px",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontSize: "2.5em", marginBottom: "12px" }}>📊</div>
              <h3 style={{ color: "#a78bfa", marginBottom: "8px", fontSize: "1.1em", fontWeight: "600" }}>Analytics</h3>
              <p style={{ color: "#cbd5e1", fontSize: "0.9em", fontWeight: "300", lineHeight: "1.5" }}>
                Get insights into document structure, topics, and content. Track usage patterns and improve knowledge management.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div style={{
          background: "linear-gradient(135deg, rgba(167, 139, 250, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)",
          border: "1px solid rgba(167, 139, 250, 0.2)",
          borderRadius: "12px",
          padding: "24px",
          marginTop: "20px",
        }}>
          <h3 style={{ color: "#a78bfa", marginBottom: "16px", fontSize: "1.1em", fontWeight: "600" }}>💡 Pro Tips</h3>
          <ul style={{ color: "#cbd5e1", fontSize: "0.95em", lineHeight: "1.8", paddingLeft: "20px" }}>
            <li>Upload documents to automatically generate summaries and extract topics</li>
            <li>Use semantic search to find information based on meaning, not just keywords</li>
            <li>Add manual topics to better categorize and organize your documents</li>
            <li>Chat responses are automatically summarized for quick consumption</li>
            <li>Search results show relevance scores so you know how closely they match your query</li>
          </ul>
        </div>
      </div>

      {/* Chat Widget */}
      <EnhancedChatBox 
        currentChatId={currentChatId}
        currentMessages={currentChatId ? chatHistory.find(c => c.id === currentChatId)?.messages || [] : []}
        onAddChat={handleAddChat}
        onUpdateChat={handleUpdateChat}
      />

      {/* Sidebar */}
      <Sidebar
        chatHistory={chatHistory}
        currentChatId={currentChatId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        isMobile={isMobile}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </div>
  );
}

export default App;