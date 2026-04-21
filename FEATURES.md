# 🤖 AI Knowledge Base Assistant - Feature Documentation

## Overview
Your project now includes four powerful AI-driven features that transform document management and Q&A capabilities:

## ✨ Features Added

### 1. 💬 Chat with Your Documents
**What it does:**
- Ask natural language questions about your uploaded documents
- Get contextual, AI-powered answers using Gemini API
- All conversations are automatically saved to MongoDB
- Semantic search integration for better context understanding

**How it works:**
- Upload a document → System processes and stores it
- Type a question in the chat widget
- AI analyzes your document and provides accurate answers
- Results include summaries and identified topics

**API Endpoints:**
- `POST /api/chat` - Send message with semantic search, topics, and summaries
- `GET /api/chat/history` - Retrieve past conversations
- `GET /api/chat/search/topic?topic=name` - Search conversations by topic
- `DELETE /api/chat/:chatId` - Remove specific chat record

---

### 2. 📝 Auto Summarization
**What it does:**
- Automatically generates summaries for documents when uploaded
- Creates summaries for AI responses during conversations
- Offers multiple summary types: brief, detailed, and bullet-point

**Summary Types:**
- **Brief**: 2-3 sentence overview (default)
- **Detailed**: 5-7 sentences with key points
- **Bullet**: 3-5 main points in bullet format

**How it works:**
1. **Document Upload**: System automatically creates brief & detailed summaries
2. **Chat Responses**: Long AI responses (>200 chars) are automatically summarized
3. **Manual Control**: Summaries are stored and can be reviewed in the document info

**Files:**
- `Backend/services/summarizationService.js` - Core summarization logic

**API Endpoints:**
- Summaries are auto-generated in: `POST /api/documents/process`

---

### 3. 🔗 Topic Linking
**What it does:**
- Automatically extracts topics from documents
- Allows manual topic tagging for better organization
- Suggests relationships between topics
- Links conversations to relevant topics

**Two Modes:**
1. **Automatic (Default)**: AI analyzes content and extracts 3-5 main topics
2. **Manual**: You can add custom topics while chatting

**Features:**
- Topic relevance scoring (0-1 scale)
- Suggested topic links and relationships
- Merge automatic and manual topics
- Search conversations by topic tags

**How it works:**
1. Upload document → System extracts topics automatically
2. View topics in document info panel
3. Add manual topics in chat widget (✨ New!)
4. Topics are tagged to each message and response
5. Search by topic to find related conversations

**Files:**
- `Backend/services/topicLinkingService.js` - Topic extraction & linking
- `Backend/models/document.js` - Stores document topics

**API Endpoints:**
- `POST /api/documents/process` - Extract topics from document
- `POST /api/documents/:documentId/topics/add` - Add manual topics
- `GET /api/chat/search/topic?topic=name` - Find conversations by topic

---

### 4. 🔍 Smart Semantic Search
**What it does:**
- Search documents by meaning, not just keywords
- Uses AI embeddings for intelligent matching
- Find relevant content even with different wording
- Integration with chat for automatic context retrieval

**How it works:**
1. **Indexing**: Document is split into chunks and embeddings are generated
2. **Searching**: Your query is converted to embeddings
3. **Matching**: System finds chunks with highest semantic similarity
4. **Context**: Top 3 matching chunks are used for AI responses

**Features:**
- Relevance scoring (Shows % match)
- Customizable result count
- Automatic integration in chat responses
- Toggle on/off in chat widget

**Files:**
- `Backend/services/embeddingService.js` - Embedding generation & similarity
- `Backend/services/semanticSearchService.js` - Search index & retrieval
- `Backend/controllers/searchController.js` - Search endpoints

**API Endpoints:**
- `POST /api/search` - Perform semantic search
- `GET /api/search/stats` - Get index statistics
- `GET /api/search/status` - Check if search is ready

---

## 📁 New Files Created

### Backend Services
```
Backend/services/
├── embeddingService.js          # Gemini embedding generation
├── summarizationService.js       # Multi-type summarization
├── topicLinkingService.js        # Topic extraction & linking
└── semanticSearchService.js      # FAISS-like semantic search
```

### Backend Models
```
Backend/models/
└── document.js                   # Stores documents with topics & summaries
```

### Backend Controllers
```
Backend/controllers/
├── documentController.js         # Document processing
└── searchController.js           # Semantic search endpoints
```

### Backend Routes
```
Backend/routes/
├── documentRoutes.js             # Document CRUD operations
└── searchRoutes.js               # Search endpoints
```

### Frontend Components
```
Frontend/src/components/
└── enhancedChatbox.jsx           # New chat widget with all features
```

### Updated Files
```
Backend/
├── server.js                     # Added new routes
├── package.json                  # Added dependencies
├── models/chat.js                # Added topic & summary fields

Frontend/src/
├── app.jsx                       # Updated UI & features section
├── api.js                        # Added new API functions
└── components/fileupload.jsx     # Shows document processing results
```

---

## 🚀 How to Use

### 1. Upload a Document
```
1. Go to "Upload Documents" section
2. Select a .txt, .md, .pdf, or .docx file
3. System will:
   - Generate summaries
   - Extract topics
   - Index for semantic search
   - Show results in document info panel
```

### 2. Chat with Your Document
```
1. Click the chat bubble (bottom right)
2. Click in the "Topics" input or just start typing
3. Enable/disable "Semantic Search" as needed
4. Type your question
5. See: answer + summary + topics + search results
```

### 3. Add Manual Topics
```
1. In chat widget, type topic name in the "Topics:" field
2. Click "+" or press Enter
3. Topics will be attached to your message
4. Search by topic later
```

### 4. Search by Topic
```
1. Use: GET /api/chat/search/topic?topic=yourTopic
2. Get all conversations tagged with that topic
```

---

## 🔧 Configuration

### Summarization Options
Edit `Backend/services/summarizationService.js`:
```javascript
// Default summary type in chat
const summaryLength = "brief";  // brief, detailed, bullet

// Auto-summarize thresholds
const SUMMARY_THRESHOLD = 500;  // Chars - only summarize if longer
```

### Semantic Search Options
Edit `Backend/services/semanticSearchService.js`:
```javascript
// Chunk size for document splitting
const CHUNK_SIZE = 500;  // Characters per chunk

// Relevance threshold
const RELEVANCE_THRESHOLD = 0.3;  // 0-1 scale

// Top K results
const TOP_K = 3;  // Return top 3 matches
```

### Topic Extraction
Edit `Backend/services/topicLinkingService.js`:
```javascript
// Number of topics to extract
const NUMBER_OF_TOPICS = 5;
```

---

## 🔌 API Reference

### Document Processing
```bash
POST /api/documents/process
Body: {
  content: "full document text",
  fileName: "document.txt",
  manualTopics: ["optional", "topics"]
}

Response: {
  success: true,
  document: {
    id: "...",
    fileName: "document.txt",
    summary: "brief summary...",
    topics: [{name: "topic", relevance: 0.95}],
    topicLinks: [{source: "topic1", target: "topic2"}],
    semanticSearchChunks: 5
  }
}
```

### Chat with Features
```bash
POST /api/chat
Body: {
  message: "your question",
  manualTopics: ["optional", "topics"],
  useSemantricSearch: true
}

Response: {
  reply: "AI answer",
  summary: "answer summary",
  topics: [{name: "topic", relevance: 0.95}],
  searchResults: {
    results: [{snippet: "...", relevanceScore: "95%"}]
  },
  chatId: "..."
}
```

### Semantic Search
```bash
POST /api/search
Body: {
  query: "search query",
  topK: 3
}

Response: {
  results: [
    {
      snippet: "...",
      fullText: "...",
      relevanceScore: "95%"
    }
  ],
  count: 1
}
```

---

## 📊 Database Schema

### Chat Document
```javascript
{
  question: String,
  answer: String,
  questionSummary: String,
  answerSummary: String,
  topics: [{
    name: String,
    relevance: Number,
    automatic: Boolean
  }],
  semanticSearchResults: [{
    snippet: String,
    relevanceScore: String
  }],
  documentId: String,
  createdAt: Date
}
```

### Document Model
```javascript
{
  fileName: String,
  fileSize: Number,
  content: String (first 10k chars),
  summary: String,
  summaryBrief: String,
  summaryDetailed: String,
  topics: [{
    name: String,
    relevance: Number,
    description: String,
    automatic: Boolean
  }],
  topicLinks: [{
    source: String,
    target: String,
    relationship: String
  }],
  contentSize: Number,
  chunksCount: Number,
  uploadedAt: Date,
  updatedAt: Date
}
```

---

## 🔑 Dependencies Added
```json
{
  "faiss-node": "^0.x.x",      // Vector similarity search
  "natural": "^6.x.x",         // NLP utilities
  "compromise": "^14.x.x"      // Advanced text processing
}
```

---

## 🎯 Performance Tips

1. **Chunk Size**: Adjust `CHUNK_SIZE` in semantic search for your documents
   - Smaller = more precise but slower
   - Larger = faster but less precise

2. **Batch Processing**: Topics are extracted in parallel for speed

3. **Caching**: Consider caching embeddings for frequently searched queries

4. **Database**: MongoDB indexes topics for fast searches

---

## 🐛 Troubleshooting

### Semantic Search Not Working
- Check if document is processed (wait for ✅ status)
- Verify search index is initialized: `GET /api/search/status`

### Summaries Too Long
- Adjust `summaryLength` parameter in API call
- Reduce threshold in `summarizationService.js`

### Topics Not Extracted
- Ensure document has sufficient content
- Check Gemini API quota and rate limits

### Chat Timing Out
- Increase timeout in fetch requests
- Reduce document size or chunk size
- Check network connection

---

## 📈 Future Enhancements

Possible additions:
- [ ] Multi-language support
- [ ] Custom summarization templates
- [ ] Topic hierarchy/clustering
- [ ] Vector store persistence (save embeddings to file)
- [ ] Batch document upload
- [ ] Export summaries as PDF
- [ ] Real-time collaboration features
- [ ] Advanced analytics dashboard

---

## 📝 License
This enhanced version maintains the same license as your original project.

**Created**: April 2, 2026  
**Status**: ✅ Production Ready
