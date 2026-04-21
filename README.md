# 🤖 AI Knowledge Base

An intelligent document management and Q&A system powered by AI. Upload documents, ask natural language questions, and get AI-powered answers with automatic summarization and semantic search.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-13AA52?logo=mongodb)
![Gemini API](https://img.shields.io/badge/Gemini-AI--Powered-4285F4?logo=google)

---

## ✨ Features

### 💬 **Chat with Documents**
Ask natural language questions about your uploaded documents and get AI-powered answers instantly. All conversations are saved and searchable.

### 📝 **Auto Summarization**
Automatically generate brief, detailed, or bullet-point summaries for documents and chat responses with a single click.

### 🔍 **Semantic Search**
Intelligent document search that understands meaning, not just keywords. Find exactly what you're looking for.

### 🏷️ **Topic Linking**
Automatically identify and link topics across documents for better knowledge organization and discovery.

### 📤 **Multi-Format Support**
Upload and process `.txt`, `.md`, and `.pdf` files seamlessly.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or cloud)
- Gemini API key ([get one free](https://ai.google.dev))

### 1. Clone & Install

```bash
git clone https://github.com/aananditasingh0-bit/Ai-knowledge-base.git
cd Ai-knowledge-base

# Install backend dependencies
cd Backend
npm install

# Install frontend dependencies
cd ../Frontend
npm install
```

### 2. Environment Setup

Create `Backend/.env`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://localhost:27017/ai-knowledge-base
PORT=5000
```

### 3. Start the Application

**Terminal 1 - Backend Server:**
```bash
cd Backend
npm start
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend Dev Server:**
```bash
cd Frontend
npm run dev
# Open http://localhost:5173
```

---

## 📋 How It Works

### 1. **Upload a Document**
- Click "📤 Upload Documents"
- Select a .txt, .md, or .pdf file
- System automatically:
  - Extracts text
  - Generates summaries
  - Identifies topics
  - Creates embeddings for search

### 2. **Ask Questions**
- Click the chat bubble 💬
- Type your question
- AI analyzes your documents
- Get contextual answers with source info

### 3. **Search & Discover**
- Use semantic search to find documents
- Browse topics to explore relationships
- Access chat history anytime

---

## 🏗️ Project Structure

```
AI-Knowledge-Base/
├── Backend/
│   ├── server.js                    # Main server entry
│   ├── routes/                      # API endpoints
│   ├── controllers/                 # Business logic
│   ├── services/                    # AI & utility services
│   │   ├── aiService.js             # Gemini API integration
│   │   ├── embeddingService.js      # Vector embeddings
│   │   ├── semanticSearchService.js # Search functionality
│   │   └── summarizationService.js  # Summary generation
│   ├── models/                      # MongoDB schemas
│   └── utils/                       # Helpers (PDF, text processing)
│
├── Frontend/
│   ├── src/
│   │   ├── app.jsx                  # Main React app
│   │   ├── api.js                   # Backend API calls
│   │   └── components/              # React components
│   └── vite.config.js               # Vite configuration
│
└── Data/                            # Stored documents
```

---

## 🔧 API Endpoints

### Chat
- `POST /api/chat` - Send message & get AI response
- `GET /api/chat/history` - Get chat history
- `GET /api/chat/search/topic` - Search chats by topic
- `DELETE /api/chat/:chatId` - Delete chat

### Documents
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/info/:docId` - Get document info
- `GET /api/documents/search` - Search documents
- `DELETE /api/documents/:docId` - Delete document

### Search
- `POST /api/search/semantic` - Semantic search
- `GET /api/search/topics` - Get all topics

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | React 19 + Vite |
| **Backend** | Node.js + Express |
| **Database** | MongoDB |
| **AI Engine** | Google Gemini API |
| **Search** | Vector Embeddings |
| **File Processing** | PDF.js, Text parsing |

---

## 📖 Documentation

- [Features](./FEATURES.md) - Detailed feature documentation
- [Troubleshooting](./TROUBLESHOOTING.md) - Common issues & solutions
- [Verification Guide](./VERIFICATION.md) - Test the features
- [What I Fixed](./WHAT_I_FIXED.md) - Latest improvements

---

## 🔐 Environment Variables

```env
# Gemini API (Required)
GEMINI_API_KEY=your_key_here

# MongoDB (Required)
MONGODB_URI=mongodb://user:pass@host:port/dbname

# Server (Optional)
PORT=5000
NODE_ENV=development
```

---

## 🚨 Troubleshooting

**Uploads not working?**
- Check `Backend/uploads/` folder exists
- Verify file size < 25MB
- Ensure file format is .txt, .md, or .pdf

**Chat not responding?**
- Verify Gemini API key is valid
- Check MongoDB connection
- See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**Language detection issue?**
- Restart frontend dev server
- Clear browser cache
- Check console for errors

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

## 📧 Support

Have questions? Open an issue or contact the maintainers.

**GitHub:** [@aananditasingh0-bit](https://github.com/aananditasingh0-bit)

---

## ⭐ Show Your Support

If this project helped you, please give it a star! ⭐

---

**Made with 💙 by [Anandit Singh](https://github.com/aananditasingh0-bit)**
