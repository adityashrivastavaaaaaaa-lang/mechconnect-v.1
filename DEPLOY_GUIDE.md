# 🚀 Free Deployment Guide (Render + Vercel)

The "Zero Cost" Stack:
*   **Backend**: Render (Web Service Free Tier) - Supports Node.js + Persistent Sockets.
*   **Database**: MongoDB Atlas (Free Shared Tier).
*   **Frontend**: Vercel (Free Hobby Tier) - Fastest Global CDN.

---

## 📦 Step 1: Push to GitHub

1.  Create a **New Repository** on GitHub (e.g., `mechconnect-monorepo`).
2.  Push your code:
    ```bash
    git init
    git add .
    git commit -m "Ready for deploy"
    git remote add origin <your-repo-url>
    git push -u origin main
    ```

---

## 🛢️ Step 2: Database (MongoDB Atlas)

1.  Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2.  Create a free **M0 Cluster**.
3.  Click **Connect** -> **Drivers**.
4.  Copy Connection String: `mongodb+srv://<user>:<password>@cluster0...`
5.  **Important**: Go to **Network Access** and Add IP Address `0.0.0.0/0` (Allow Anywhere) so Render can connect.

---

## 🧠 Step 3: Backend (Render.com)

1.  Create account on [Render](https://render.com/).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub Repo.
4.  **Settings**:
    *   **Root Directory**: `backend` (Important!)
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm run start`
    *   **Instance Type**: Free
5.  **Environment Variables** (Scroll down):
    *   `MONGO_URI`: (Paste your Atlas URL)
    *   `JWT_SECRET`: `supersecretkey123`
    *   `PORT`: `10000` (Optional, Render sets it, but safe to add)
6.  Click **Deploy Web Service**.
7.  **Wait**: It takes 2-3 mins. Once live, copy the URL (e.g., `https://mechconnect-api.onrender.com`).

---

## 🖥️ Step 4: Frontend (Vercel)

1.  Create account on [Vercel](https://vercel.com/).
2.  **Add New Project** -> Import GitHub Repo.
3.  **Config**:
    *   **Root Directory**: Click Edit -> Select `frontend`.
    *   **Framework Preset**: Vite (should confirm automatically).
    *   **Environment Variables**:
        *   `VITE_API_URL`: `https://mechconnect-api.onrender.com` (Your Render URL)
4.  Click **Deploy**.

---

## 🛑 Final Polish

1.  **CORS**: Once Vercel provides your frontend URL (e.g., `https://mechconnect.vercel.app`), go back to **Render** -> **Environment Variables**.
    *   Add `FRONTEND_URL`: `https://mechconnect.vercel.app`
    *   (Your `server.js` uses this env var for CORS).
    *   Redeploy Backend.

## ✅ Done!
You now have a production-grade, real-time app for free.
- **Frontend**: `https://mechconnect.vercel.app`
- **Backend API**: `https://mechconnect-api.onrender.com`

