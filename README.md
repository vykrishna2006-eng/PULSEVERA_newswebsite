# PULSEVERA - AI-Powered News Platform

## Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)
- NewsAPI key from https://newsapi.org

### 1. Backend Setup
```bash
cd backend
npm install
# Create .env file (see backend/.env.example)
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Environment Variables
Backend `.env`:
- PORT=5000
- MONGO_URI=your_mongodb_connection_string
- JWT_SECRET=your_jwt_secret_key
- NEWS_API_KEY=your_newsapi_key
- CLIENT_URL=http://localhost:5173

Frontend `.env`:
- VITE_API_URL=http://localhost:5000/api
