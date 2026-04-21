# ✅ Verification Checklist

## Step 1: Backend Status
- [ ] Backend is running on port 5000
  - Check: `netstat -ano | findstr :5000` should show LISTENING
  - Or: `Invoke-WebRequest http://localhost:5000/health`

- [ ] Health endpoint responds
  - Check: `curl http://localhost:5000/health`
  - Should show: `"status":"OK"`

## Step 2: Frontend Connection
- [ ] Frontend loads without errors
  - Check browser console (F12)
  - Should not show "Connection refused"

- [ ] API file is correct
  - Check: [Frontend/src/api.js](Frontend/src/api.js) line 3
  - Should be: `baseURL: "http://localhost:5000"`

## Step 3: Document Upload
- [ ] Upload section is visible
  - See: "📤 Upload Documents"
  
- [ ] Can select a file
  - Try: Click "Select a document to upload"
  
- [ ] Document processes successfully
  - Wait for: "✅ Document processed successfully"
  - See: Summary, topics, search chunks

- [ ] No errors in console
  - Check: Browser f12 console
  - Should see network requests to `/api/documents/process`

## Step 4: Chat Functionality
- [ ] Chat widget loads
  - Click: Chat bubble (💬) bottom right
  
- [ ] Welcome message appears
  - See: Instructions for using chat
  
- [ ] Can type message
  - Try: Typing something in input box
  
- [ ] Message sends
  - Click send button or press Enter
  
- [ ] Gets response from backend
  - See: AI response within 5-10 seconds
  - If error, check: TROUBLESHOOTING.md

- [ ] Summary shown (if response is long)
  - Under response if > 200 characters
  
- [ ] Topics displayed
  - See: Hash tags under response
  
- [ ] No console errors
  - Check: Browser F12 console
  - Should be clean (no red errors)

## Step 5: Error Handling
- [ ] Chat without document shows clear error
  - Message: "📁 No document loaded..."
  - NOT: "Connection refused"
  
- [ ] Error messages are helpful
  - Include: What's wrong and what to do
  
- [ ] Backend stays running after errors
  - Try: Multiple messages
  - Backend should keep working

## Step 6: Optional - MongoDB
- [ ] MongoDB check (not required)
  - Run: `tasklist | findstr "mongod"`
  - If empty: MongoDB not running (OK - optional)
  - If listed: MongoDB is running (Good for persistence)

---

## Quick Test Commands

### Test Backend Health
```powershell
Invoke-WebRequest -Uri http://localhost:5000/health -UseBasicParsing
```
Expected: Status 200, JSON response with "status":"OK"

### Test Chat Without Document
```powershell
$body = @{
    message = "test"
    manualTopics = @()
    useSemantricSearch = $false
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:5000/api/chat `
  -Method POST -ContentType "application/json" -Body $body `
  -UseBasicParsing
```
Expected: Status 400, "No document loaded" error message

---

## Successful Setup Indicators

✅ Backend console shows:
```
🔑 Gemini API Key: ✅ Set
Server running on http://localhost:5000
```

✅ Browser shows:
```
No red errors in console (F12)
Welcome message in chat
Can click and type
```

✅ Document upload shows:
```
✅ Document processed successfully
Summary text visible
Topics listed
Search chunks: X
```

✅ Chat shows:
```
User message (right side, blue)
Bot response (left side, gray)
Summary under response if long
Topics as hash tags
```

---

## Troubleshooting Steps

If any check fails:

1. **Backend not responding?**
   - Is it running? `npm start` in Backend folder
   - Is port 5000 free? `netstat -ano | findstr :5000`
   - Wait 3 seconds after starting

2. **Document won't process?**
   - Check browser console (F12) for specific error
   - Try smaller text file first
   - Check Gemini API key in `.env`

3. **Chat gives error?**
   - Upload document first (required)
   - Check `/health` endpoint
   - Restart backend

4. **MongoDB warning?**
   - This is OK - app works without it
   - To remove warning: Install MongoDB

---

## Common Verification Issues

### "Backend not running"
```bash
# Verify backend started
netstat -ano | findstr :5000

# If not showing, start it:
cd Backend
npm start
```

### "Can't see health endpoint"
```bash
# Restart backend - health endpoint was added in latest version
npm start  # Stop (Ctrl+C) and restart
```

### "Old files still running"
```bash
# Kill old process and restart
taskkill /PID [process_id] /F
npm start
```

---

## Final Checklist Summary

- [ ] Backend running ✅
- [ ] Health endpoint works ✅
- [ ] Frontend loads ✅
- [ ] Can upload document ✅
- [ ] Document shows results ✅
- [ ] Can chat with document ✅
- [ ] Getting responses with summaries ✅
- [ ] Topics extracting correctly ✅
- [ ] Errors are clear and helpful ✅
- [ ] No console errors ✅

---

## All Systems Go! 🚀

Once all checkboxes are checked:
✅ **Your AI Knowledge Base is fully functional!**

You can now:
1. Upload documents
2. Ask questions about them
3. Get auto-summaries
4. See topic tags
5. Use semantic search
6. Toggle features on/off

Enjoy! 🎉

---

**Last Updated:** April 2, 2026  
**Backend Status:** ✅ Fixed and Verified  
**Frontend Status:** ✅ Updated with better error handling
