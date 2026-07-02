# PULSEVERA — Complete Deployment Guide

Stack: Frontend → Vercel (free) | Backend → Render (free) | Database → MongoDB Atlas (free)

---

## STEP 1 — MongoDB Atlas (Database)

1. Go to https://mongodb.com/atlas and click "Try Free"
2. Sign up with Google or email
3. Choose FREE tier → "M0 Sandbox" → any region → Create
4. On "Security" tab → Database Access → Add New User
   - Username: pulsevera
   - Password: (click "Autogenerate" and COPY IT)
   - Role: Atlas Admin → Add User
5. On "Security" tab → Network Access → Add IP Address → Allow Access from Anywhere (0.0.0.0/0) → Confirm
6. On "Database" tab → Connect → "Connect your application"
   - Driver: Node.js, Version: 5.5 or later
   - Copy the connection string — looks like:
     mongodb+srv://pulsevera:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   - Replace <password> with your actual password
   - Add the database name before the "?":
     mongodb+srv://pulsevera:YOURPASSWORD@cluster0.xxxxx.mongodb.net/pulsevera?retryWrites=true&w=majority
   - SAVE THIS — you need it in Step 3

---

## STEP 2 — NewsAPI Key

1. Go to https://newsapi.org/register
2. Fill in your name, email, password → Create Account
3. Verify your email
4. Go to https://newsapi.org/account
5. Copy your API Key — looks like: a1b2c3d4e5f6789012345678abcdef12
6. SAVE THIS — you need it in Step 3

---

## STEP 3 — Deploy Backend on Render

1. Go to https://render.com → Sign up (use GitHub)
2. Push your code to GitHub first:
   a. Go to https://github.com/new → Create repo named "pulsevera"
   b. In your project folder, open a terminal and run:
      git init
      git add .
      git commit -m "Initial commit"
      git remote add origin https://github.com/YOUR_USERNAME/pulsevera.git
      git push -u origin main

3. On Render → New → Web Service
4. Connect your GitHub repo → Select "pulsevera"
5. Fill in the settings:
   - Name: pulsevera-backend
   - Root Directory: backend
   - Runtime: Node
   - Build Command: npm install
   - Start Command: npm start
   - Instance Type: Free

6. Click "Advanced" → "Add Environment Variable" — add ALL of these:

   Key                Value
   ───────────────────────────────────────────────────────
   PORT               5000
   NODE_ENV           production
   MONGO_URI          (paste your MongoDB URI from Step 1)
   JWT_SECRET         (make up any long random string, eg: Pulsevera@2026#SecretKey!XYZ)
   NEWS_API_KEY       (paste your NewsAPI key from Step 2)
   CLIENT_URL         https://pulsevera.vercel.app

7. Click "Create Web Service"
8. Wait ~3 minutes for it to build
9. You will get a URL like: https://pulsevera-backend.onrender.com
10. SAVE THIS URL — you need it in Step 4

   Test it works: open https://pulsevera-backend.onrender.com/api/health
   Should show: {"status":"OK","message":"Pulsevera API is running"}

---

## STEP 4 — Deploy Frontend on Vercel

1. Go to https://vercel.com → Sign up with GitHub
2. Click "New Project" → Import your "pulsevera" repo
3. Fill in the settings:
   - Framework Preset: Vite
   - Root Directory: frontend    ← IMPORTANT, click Edit and type "frontend"
   - Build Command: npm run build
   - Output Directory: dist
   - Install Command: npm install

4. Click "Environment Variables" → Add this:

   Key                    Value
   ─────────────────────────────────────────────────────────────────
   VITE_API_URL           https://pulsevera-backend.onrender.com/api

   (Use the Render URL you got in Step 3)

5. Click "Deploy"
6. Wait ~2 minutes
7. You get a URL like: https://pulsevera.vercel.app

---

## STEP 5 — Update CORS (Final Step)

Now that you have both URLs, go back to Render:
1. Open your pulsevera-backend service
2. Environment → Edit CLIENT_URL
3. Change it to your actual Vercel URL: https://pulsevera.vercel.app
4. Save → Render redeploys automatically (~1 min)

---

## DONE! Your website is live at https://pulsevera.vercel.app

---

## Troubleshooting

PROBLEM: Backend shows "MongoDB connection failed"
FIX: Check your MONGO_URI in Render env vars. Make sure you replaced <password> and added /pulsevera before the ?

PROBLEM: Frontend shows blank page
FIX: Check Vercel build logs. Make sure Root Directory is set to "frontend"

PROBLEM: News not loading
FIX: Check NEWS_API_KEY in Render env vars. Also check Render logs for API errors.

PROBLEM: Login/Register not working
FIX: Make sure VITE_API_URL in Vercel points to your Render backend URL (not localhost)

PROBLEM: Render backend goes to sleep (free tier)
FIX: Free Render services sleep after 15 min of inactivity. First load takes ~30 seconds to wake up.
     To avoid this, use UptimeRobot (free) to ping your backend every 10 minutes:
     https://uptimerobot.com → Add monitor → HTTP(s) → URL: https://pulsevera-backend.onrender.com/api/health

---

## Local Development (on your own PC)

1. Fill in backend/.env:
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=any_secret_string
   NEWS_API_KEY=your_newsapi_key
   CLIENT_URL=http://localhost:5173

2. Terminal 1 (Backend):
   cd backend
   npm install
   npm run dev
   → Running at http://localhost:5000

3. Terminal 2 (Frontend):
   cd frontend
   npm install
   npm run dev
   → Running at http://localhost:5173

4. Open http://localhost:5173 in your browser
