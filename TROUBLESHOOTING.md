# 🔧 Troubleshooting Guide

## Issue: "Unable to connect to backend"

### Quick Diagnosis Checklist

1. **Is the backend server running?**
   ```bash
   # Check if port 5000 is listening
   netstat -ano | findstr :5000
   # Should show: TCP    0.0.0.0:5000 ... LISTENING
   ```

2. **Is MongoDB running?** (Optional, but recommended for persistence)
   ```bash
   # Check if MongoDB is running
   tasklist | findstr "mongod"
   ```

3. **Is the frontend pointing to the correct backend URL?**
   - Check: `Frontend/src/api.js` line 3
   - Should be: `baseURL: "http://localhost:5000"`

4. **Test the backend directly:**
   ```bash
   # Test if server is responding
   curl http://localhost:5000/
   # Should return: {"message":"The server is up and running"}
   
   # Check health status
   curl http://localhost:5000/health
   ```

---

## Common Issues & Solutions

### ❌ "Please upload a file first"
**Problem:** Chat says document is required  
**Solution:**
1. Close chat widget
2. Go to "📤 Upload Documents" section at the top
3. Click "Select a file"
4. Choose a .txt, .md, or .pdf file
5. Wait for "✅ Document processed successfully"
6. Open chat and try again

---

### ❌ "Failed to get AI response"
**Problem:** AI service error  
**Solution:**
1. Check if Gemini API key is set in `Backend/.env`
   ```
   GEMINI_API_KEY=your_actual_key_here
   ```
2. Verify the key is valid (check Google AI Studio)
3. Check API quota isn't exceeded
4. Restart backend: `npm start`

---

### ❌ "Network Error / Connection Refused"
**Problem:** Backend not reachable  
**Solution:**

**Step 1: Start Backend**
```bash
cd Backend
npm install  # If you haven't yet
npm start
```

Should show:
```
🔑 Gemini API Key: ✅ Set
Server running on http://localhost:5000
```

**Step 2: Wait for backend to fully initialize** (takes ~3 seconds)

**Step 3: Reload frontend** (Ctrl+R or Cmd+R)

**Step 4: Test connection**
```bash
# Open browser and visit:
http://localhost:5000/health
```

Should show:
```json
{
  "status": "OK",
  "message": "Server is running",
  ...
}
```

---

### ⚠️ "MongoDB not available. Running in limited mode"
**Problem:** Database isn't running (WARNING, NOT ERROR)  
**Solution:**

This is OK! The app will still work:
- ✅ Chat works
- ✅ Documents are processed
- ✅ Summaries generated
- ✅ Topics extracted
- ❌ Data won't be permanently saved (resets on restart)

**To enable persistence:**

**Option 1: Install MongoDB Community**
- Download: https://www.mongodb.com/try/download/community
- Install and run MongoDB
- Restart backend

**Option 2: Use MongoDB Atlas (Cloud)**
- Sign up: https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string
- Add to `Backend/.env`:
  ```
  MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ai-database
  ```

---

### 🐌 "Responses are slow"
**Problem:** AI responses taking too long  
**Solution:**

1. **Check internet connection** - Gemini API needs connectivity
2. **Check API quota** - Visit https://aistudio.google.com
3. **Reduce document size** - Smaller documents = faster processing
4. **Restart backend** - Sometimes helps with performance

---

### ❌ "Summarization/Topics/Search not working"
**Problem:** Specific features failing  
**Solution:**

1. Check console for specific errors:
   - Open browser DevTools (F12)
   - Click "Console" tab
   - Look for error messages

2. **If Summarization fails:**
   - Document might be too long
   - Gemini API quota exceeded
   - Try shorter document

3. **If Topics don't extract:**
   - Document content might be too short
   - Try document with more text

4. **If Search doesn't work:**
   - Make sure document is uploaded first
   - Check `/health` endpoint for search status

---

## Full Diagnostic Check

Run this to verify everything:

```bash
# 1. Check backend is running
curl http://localhost:5000/health

# 2. Check Gemini API
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}'
# Should return: "Please upload a file first" (not a connection error)

# 3. Test document upload
# Use frontend UI to upload a document
# Should see: ✅ Document processed successfully

# 4. Test chat
# Ask a question in chat
# Should get response within 10 seconds
```

---

## Backend Logs Interpretation

### ✅ Good Startup
```
🔑 Gemini API Key: ✅ Set
[MongoDB warning about not connecting - OK]
Server running on http://localhost:5000
```

### ❌ Bad Startup
```
🔑 Gemini API Key: ❌ Not Set        ← Add to .env
[Error connecting to port]            ← Port already in use (change PORT in .env)
```

---

## Check Server Health

```bash
# Full health check URL
http://localhost:5000/health

# Returns:
{
  "status": "OK",
  "features": {
    "chat": "✅ Available",
    "documents": "✅ Available",
    "search": "✅ Available",
    "summarization": "✅ Available",
    "topicLinking": "✅ Available"
  }
}
```

---

## Port Already In Use

If port 5000 is already in use:

**Option 1: Kill existing process**
```bash
# Find process on port 5000
netstat -ano | findstr :5000

# Kill it (replace 1234 with actual PID)
taskkill /PID 1234 /F

# Start backend again
npm start
```

**Option 2: Use different port**
```bash
# Set in Backend/.env
PORT=5001

# Then access at:
http://localhost:5001
```

And update Frontend:
```bash
# In Frontend/src/api.js line 3
baseURL: "http://localhost:5001"
```

---

## Still Having Issues?

### Check the backend console
Look for these specific messages:
- `🔄 Processing...` - Shows active processing
- `❌ Error:` - Shows what went wrong
- `⚠️ Warning:` - Indicates fallback mode

### Enable Debug Mode
```bash
# In Backend/.env add:
NODE_ENV=development

# Restart backend for more verbose logs
npm start
```

### Frontend Console (F12)
- Check for JavaScript errors
- Look for network errors (red entries)
- Check API response status codes

---

## Quick Reference

| Error | Solution |
|-------|----------|
| Connection refused | Start backend: `npm start` in Backend folder |
| No document loaded | Upload document first via UI |
| Invalid API key | Check Gemini API key in `.env` |
| MongoDB error | Optional - can work without it |
| Slow responses | Check internet, API quota, or restart |
| Port in use | Kill existing process or change PORT in `.env` |
| Features not working | Check backend console for specific errors |

---

## Getting Help

1. **Check logs** - Backend and browser console show detailed errors
2. **Verify basics** - Backend running, document uploaded, API key set
3. **Test endpoints** - Use health check and curl commands
4. **Restart everything** - Kill backend, restart, reload frontend
5. **Check documentation** - See [FEATURES.md](FEATURES.md) and [QUICKSTART.md](QUICKSTART.md)

---

**Version:** April 2, 2026  
**Last Updated:** Fixed error handling and MongoDB optional mode
