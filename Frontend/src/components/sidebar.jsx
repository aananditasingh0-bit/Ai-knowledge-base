import React, { useState } from "react";

const Sidebar = ({ chatHistory, onSelectChat, onNewChat, currentChatId, isMobile = false, isOpen = false, onClose = () => {} }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const truncateText = (text, maxLength = 30) => {
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  const getChatPreview = (messages) => {
    if (messages.length === 0) return "New chat";
    const firstUserMessage = messages.find((msg) => msg.sender === "user");
    return firstUserMessage?.text || "Chat";
  };

  // Hide sidebar on mobile if not open
  if (isMobile && !isOpen) {
    return null;
  }

  return (
    <div
      style={{
        position: isMobile ? "fixed" : "fixed",
        left: 0,
        top: 0,
        height: "100vh",
        width: isCollapsed ? "70px" : isMobile ? "85vw" : "260px",
        maxWidth: isCollapsed ? "70px" : "280px",
        background: "linear-gradient(135deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.98) 100%)",
        borderRight: "1px solid rgba(99, 102, 241, 0.2)",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.3s ease",
        zIndex: 9999,
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px",
          borderBottom: "1px solid rgba(99, 102, 241, 0.2)",
          minHeight: "70px",
        }}
      >
        {!isCollapsed && (
          <div
            style={{
              color: "#f1f5f9",
              fontWeight: "600",
              fontSize: "1em",
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            💬 Chats
          </div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? "Expand" : "Collapse"}
          style={{
            background: "rgba(99, 102, 241, 0.3)",
            border: "none",
            color: "#cbd5e1",
            borderRadius: "6px",
            padding: "6px 8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s ease",
            marginLeft: isCollapsed ? "0" : "auto",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "rgba(99, 102, 241, 0.5)";
            e.target.style.color = "#a78bfa";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "rgba(99, 102, 241, 0.3)";
            e.target.style.color = "#cbd5e1";
          }}
        >
          {isCollapsed ? "→" : "←"}
        </button>
      </div>

      {/* New Chat Button */}
      <div
        style={{
          padding: isCollapsed ? "8px" : "12px 16px",
          borderBottom: "1px solid rgba(99, 102, 241, 0.2)",
        }}
      >
        <button
          onClick={() => {
            onNewChat();
            if (isMobile) onClose();
          }}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "rgba(99, 102, 241, 0.3)",
            color: "#f1f5f9",
            border: "1px solid rgba(99, 102, 241, 0.4)",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "0.9em",
            transition: "all 0.2s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            whiteSpace: "nowrap",
            overflow: "hidden",
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "rgba(99, 102, 241, 0.5)";
            e.target.style.borderColor = "#6366f1";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "rgba(99, 102, 241, 0.3)";
            e.target.style.borderColor = "rgba(99, 102, 241, 0.4)";
          }}
        >
          <span>+</span>
          {!isCollapsed && "New Chat"}
        </button>
      </div>

      {/* Chat History */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: isCollapsed ? "8px" : "12px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
        }}
      >
        {chatHistory.length === 0 ? (
          !isCollapsed && (
            <div
              style={{
                color: "#64748b",
                fontSize: "0.85em",
                textAlign: "center",
                padding: "20px 10px",
                fontWeight: "300",
              }}
            >
              No previous chats
            </div>
          )
        ) : (
          chatHistory.map((chat) => (
            <button
              key={chat.id}
              onClick={() => {
                onSelectChat(chat.id);
                if (isMobile) onClose();
              }}
              title={getChatPreview(chat.messages)}
              style={{
                padding: isCollapsed ? "8px" : "12px",
                backgroundColor:
                  currentChatId === chat.id
                    ? "rgba(99, 102, 241, 0.3)"
                    : "rgba(99, 102, 241, 0.1)",
                color: currentChatId === chat.id ? "#a78bfa" : "#cbd5e1",
                border:
                  currentChatId === chat.id
                    ? "1px solid rgba(99, 102, 241, 0.4)"
                    : "1px solid rgba(99, 102, 241, 0.2)",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "0.85em",
                textAlign: "left",
                transition: "all 0.2s ease",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              onMouseOver={(e) => {
                if (currentChatId !== chat.id) {
                  e.target.style.backgroundColor = "rgba(99, 102, 241, 0.2)";
                }
              }}
              onMouseOut={(e) => {
                if (currentChatId !== chat.id) {
                  e.target.style.backgroundColor = "rgba(99, 102, 241, 0.1)";
                }
              }}
            >
              {isCollapsed ? "💬" : truncateText(getChatPreview(chat.messages))}
            </button>
          ))
        )}
      </div>

      {/* Scroll Indicator */}
      <style>{`
        div::-webkit-scrollbar {
          width: 6px;
        }
        div::-webkit-scrollbar-track {
          background: rgba(99, 102, 241, 0.1);
        }
        div::-webkit-scrollbar-thumb {
          background: rgba(99, 102, 241, 0.3);
          border-radius: 3px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(99, 102, 241, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
