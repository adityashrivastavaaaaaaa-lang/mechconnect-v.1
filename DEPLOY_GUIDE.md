# 🚀 Single-Step Deployment Guide (Render)

This method deploys the **entire app** (Frontend + Backend) as **ONE service** on Render. This is the easiest, robust way to pitch.

---

## 📦 Step 1: Push to GitHub
1.  Push your entire codebase to a new GitHub repository.

## 🛢️ Step 2: Database (MongoDB Atlas)
1.  Create a free **M0 Cluster** on MongoDB Atlas.
2.  **Network Access**: Allow `0.0.0.0/0`.
3.  **Database Access**: Create a user.
4.  Copy Connection String (`mongodb+srv://...`).

## 🛠️ Step 3: Deploy on Render

1.  Create account on [Render](https://render.com/).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub Repository.
4.  **Configure Settings** (Exact Values Required):
    *   **Root Directory**: `.` (Leave empty).
    *   **Environment**: `Node`
    *   **Build Command**: `cd frontend && npm install && npm run build && cd ../backend && npm install`
        *   *(This One-Liner installs dependencies and builds the UI)*
    *   **Start Command**: `node backend/src/server.js`
    *   **Instance Type**: Free.

5.  **Environment Variables**:
    *   `MONGO_URI`: (Your Atlas Connection String)
    *   `JWT_SECRET`: `pitchdemo123`
    *   `NODE_ENV`: `production` (**Critical**: Tells backend to serve the frontend files)

6.  Click **Deploy**.

## ✅ Success!
Your app will be live at `https://your-app-name.onrender.com`.
*   Open `.../admin` for Admin.
*   Open `.../partner` for Partner.
*   Open `.../customer` for Customer.
*   **Zero CORS issues.**
*   **Zero Socket latency issues.**
