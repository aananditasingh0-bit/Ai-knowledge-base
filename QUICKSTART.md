# 🚀 Quick Start Guide

## Installation & Setup

### 1. Install Dependencies
```bash
cd Backend
npm install
cd ../Frontend
npm install
```

### 2. Environment Setup
Ensure `.env` file in Backend folder has:
```
GEMINI_API_KEY=your_api_key_here
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Start the Application

**Terminal 1 - Backend:**
```bash
cd Backend
npm start
# Should show: Server running on http://localhost:5000
```

**Terminal 2 - Frontend (if using React dev server):**
```bash
cd Frontend
npm run dev
# Should show: VITE v... ready in ... ms
```

---

## 📋 Quick Workflow

### Step 1: Upload a Document
1. Open the application
2. Go to "📤 Upload Documents" section
3. Select a .txt, .md, or .pdf file
4. Wait for processing (5-10 seconds)
5. See summary, topics, and search status

### Step 2: Ask Questions
1. Click the chat bubble 💬 (bottom right)
2. Type your question
3. Get answer + auto-summary + topics
4. View semantic search results

### Step 3: Add Topics (Optional)
1. In chat widget, type a topic name in "Topics:" field
2. Click + button or press Enter
3. Topic appears as tag
4. Gets attached to your message

### Step 4: Search Conversations
Use API:
```bash
curl "http://localhost:5000/api/chat/search/topic?topic=economics"
```

---

## 4️⃣ Key Features at a Glance

| Feature | Auto | Manual | Details |
|---------|------|--------|---------|
| **Chat** | ✅ | Manual queries | Real-time AI responses |
| **Summaries** | ✅ | Auto-generated | Brief, detailed, bullet options |
| **Topics** | ✅ | ✅ | Extract + tag manually |
| **Search** | ✅ | Semantic | Find by meaning, not keywords |

---

## 🧪 Testing the Features

### Test 1: Basic Chat
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is this document about?",
    "manualTopics": [],
    "useSemantricSearch": true
  }'
```

### Test 2: Semantic Search
```bash
curl -X POST http://localhost:5000/api/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "find information about pricing",
    "topK": 3
  }'
```

### Test 3: Document Processing
```bash
curl -X POST http://localhost:5000/api/documents/process \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Your document text here...",
    "fileName": "test.txt",
    "manualTopics": ["important"]
  }'
```

---

## 📱 UI Features

### Chat Widget
- **Open/Close**: Click the bubble
- **Semantic Search Toggle**: Button at top
- **Add Topics**: Input field at top
- **See Summaries**: Displayed under each response
- **View Topics**: Hash tags under responses
- **Search Results**: Shown for each message

### Document Upload
- **Status Updates**: Real-time progress messages
- **Document Info**: Summary, topics, search chunks
- **Topic Links**: Suggested relationships
- **Statistics**: Content size and chunk count

---

## ⚙️ Configuration

### Quick Customizations

**Increase/Decrease Summary Length**
Edit `Backend/services/summarizationService.js`:
```javascript
// Change from "brief" to "detailed" or "bullet"
const summaryType = "brief";
```

**Adjust Search Chunk Size**
Edit `Backend/services/semanticSearchService.js`:
```javascript
// Smaller = more precise, larger = faster
const CHUNK_SIZE = 500;
```

**Change Number of Topics**
Edit `Backend/services/topicLinkingService.js`:
```javascript
// Extract more or fewer topics
const NUMBER_OF_TOPICS = 5;
```

---

## 📊 Expected Output Example

### Document Upload Response
```json
{
  "success": true,
  "document": {
    "id": "507f1f77bcf86cd799439011",
    "fileName": "report.txt",
    "summary": "This report discusses quarterly financial performance showing strong growth in Q2...",
    "topics": [
      { "name": "Financial Performance", "relevance": 0.98 },
      { "name": "Quarterly Growth", "relevance": 0.95 },
      { "name": "Revenue Analysis", "relevance": 0.92 }
    ],
    "topicLinks": [
      {
        "source": "Financial Performance",
        "target": "Quarterly Growth",
        "relationship": "related"
      }
    ],
    "semanticSearchChunks": 8
  }
}
```

### Chat Response
```json
{
  "reply": "Based on the document, the quarterly growth was driven by increased market demand...",
  "summary": "Quarterly growth was caused by increased market demand and expanded distribution...",
  "topics": [
    { "name": "Market Demand", "relevance": 0.89, "automatic": true },
    { "name": "Growth Drivers", "relevance": 0.87, "automatic": true }
  ],
  "searchResults": {
    "results": [
      {
        "snippet": "...increased market demand in Q2 led to 23% revenue growth...",
        "relevanceScore": "98%"
      }
    ]
  }
}
```

---

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| "No document loaded" | Upload a document first |
| Slow responses | Check internet connection, API quota |
| Search not working | Process document (✅ status required) |
| Topics missing | Ensure document has enough content |
| Summaries too short | Change to "detailed" mode |
| Port already in use | Change PORT in .env |

---

## 📞 Support

For detailed documentation, see: `FEATURES.md`

Common questions:
- **Q: Can I use multiple documents?** A: Yes, upload new document to replace current one
- **Q: Is data stored?** A: Yes, in MongoDB (secure)
- **Q: Can I export data?** A: Yes, via API or database export
- **Q: Works offline?** A: No, needs Gemini API connection

---

## 🎉 You're All Set!

Your AI Knowledge Base now has:
- ✅ Document Q&A
- ✅ Auto-summaries
- ✅ Smart topics
- ✅ Semantic search

**Start by uploading a document in the UI or using the API!**
