import { askAI } from "../services/aiService.js";

export const handleChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    if (!global.fileData) {
      return res.status(400).json({ 
        error: "📁 No document loaded",
        message: "Please upload a document first."
      });
    }

    console.log("🔄 Chat:", message.substring(0, 50) + "...");

    // Get AI response (only API call)
    let response;
    try {
      response = await askAI(message, global.fileData);
      console.log("✅ Response generated");
    } catch (err) {
      console.error("❌ AI Error:", err.message);
      return res.status(500).json({ 
        error: "Failed to get response",
        details: err.message 
      });
    }

    // Return response
    res.json({
      success: true,
      reply: response,
    });

    console.log("✅ Chat completed");
  } catch (error) {
    console.error("❌ Chat Error:", error);
    res.status(500).json({ 
      error: "Internal server error",
      message: error.message,
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// Get chat history with topics and summaries
export const getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .select("question answer topics questionSummary answerSummary createdAt");

    res.json(chats);
  } catch (error) {
    console.error("❌ Get History Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Search chats by topic
export const searchByTopic = async (req, res) => {
  try {
    const { topic } = req.query;

    const chats = await Chat.find({
      "topics.name": { $regex: topic, $options: "i" },
    }).sort({ createdAt: -1 });

    res.json(chats);
  } catch (error) {
    console.error("❌ Topic Search Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// Delete chat record
export const deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;

    await Chat.findByIdAndDelete(chatId);
    res.json({ message: "Chat deleted successfully" });
  } catch (error) {
    console.error("❌ Delete Chat Error:", error.message);
    res.status(500).json({ error: error.message });
  }
};