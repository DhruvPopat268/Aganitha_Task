# Pastebin-Lite Backend

Node.js/Express backend for the Pastebin-Lite application.

## 🚀 Quick Start

```bash
npm install
npm start
```

## 📁 Project Structure

```
backend/
├── controllers/
│   └── pasteController.js    # Business logic for paste operations
├── database/
│   └── db.js                # MongoDB connection setup
├── models/
│   └── Paste.js             # Mongoose schema for pastes
├── routes/
│   ├── api/
│   │   └── pasteRoutes.js   # API endpoints (/api/pastes)
│   └── view/
│       └── pasteRoutes.js   # HTML view endpoints (/p/:id)
├── .env                     # Environment variables
├── package.json
└── server.js               # Express server entry point
```

## 🔧 Environment Variables

Create a `.env` file:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/pastebin
BASE_URL=http://localhost:3000
TEST_MODE=0
```

## 📋 API Endpoints

### Health Check
- **GET** `/api/healthz` - Check server and database status

### Paste Operations
- **POST** `/api/pastes` - Create new paste
- **GET** `/api/pastes/:id` - Fetch paste (JSON response)
- **GET** `/p/:id` - View paste (HTML response)

## 🧪 Testing Mode

Set `TEST_MODE=1` for deterministic time testing. Send requests with:
```
x-test-now-ms: <timestamp_in_milliseconds>
```

## 🗄️ Database Schema

```javascript
{
  content: String,      // Paste content
  createdAt: Date,      // Creation timestamp
  expiresAt: Date,      // Expiration time (null = no expiry)
  maxViews: Number,     // Max view limit (null = unlimited)
  viewCount: Number     // Current view count
}
```