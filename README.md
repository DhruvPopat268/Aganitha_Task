# Pastebin-Lite

A lightweight Pastebin-like application that allows users to create text pastes and share them via a unique URL.  
Each paste can optionally expire based on time (TTL) or view count.

---

## ⚠️ Backend Cold Start Note

The backend is deployed on **Render (Free Tier)**.

- Render free servers go to sleep when idle
- The first request may take **~20–30 seconds** to respond
- Subsequent requests are fast

Please wait if the first request feels slow.

---

## 🏗️ System Architecture

![System Architecture](demo/system_architecture.png)

### Architecture Flow Explanation

1. **User Creates Paste**: User fills form → CreatePaste component → API call → Backend validation → MongoDB storage
2. **User Views Paste**: User visits URL → ViewPaste component → API call → Backend retrieval → View count increment
3. **Direct HTML View**: User visits `/p/:id` → Backend renders HTML directly → No frontend involvement
4. **Expiry Logic**: Backend checks TTL and view limits before serving content
5. **Cold Start**: Render free tier sleeps when idle, first request takes 20-30 seconds

---

## 🧱 Tech Stack

### Frontend
- React
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Persistence Layer
- **MongoDB**

MongoDB is used as the persistent storage layer to ensure data survives across requests and server restarts.  
No in-memory storage is used for paste persistence.

---

## 🚀 Run Locally

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 📋 API Endpoints

### Health Check
```
GET /api/healthz
```

### Create Paste
```
POST /api/pastes
Content-Type: application/json

{
  "content": "string",
  "ttl_seconds": number (optional),
  "max_views": number (optional)
}
```

### Fetch Paste (API)
```
GET /api/pastes/:id
```

### View Paste (HTML)
```
GET /p/:id
```

---

## 🧪 Testing

For deterministic time testing, set:
```bash
TEST_MODE=1
```

Then send requests with header:
```
x-test-now-ms: <timestamp_in_milliseconds>
```