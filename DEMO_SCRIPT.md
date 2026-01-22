# 🎬 THE INVESTOR DEMO SCRIPT

**Goal**: Show "Air Traffic Control" - synchronized real-time state across 3 apps.

## 🛠️ Setup (Do this 5 mins before meeting)

1.  **Terminal**: Ensure `npm run dev` is running in both `frontend` and `backend` folders.
2.  **Browser**: Open **3 Separate Windows** (not tabs, so you can show them side-by-side or alt-tab easily).
    *   **Window 1 (Admin)**: `http://localhost:5173/admin`
    *   **Window 2 (Partner)**: `http://localhost:5173/partner`
    *   **Window 3 (Customer)**: `http://localhost:5173/customer`

---

## 🎭 ACT 1: The "Command Center" (Admin)
*Focus: "We have total visibility."*

1.  Go to **Window 1 (Admin)**.
2.  **Login/Register**:
    *   If first time, click "Need an account? Register".
    *   Name: `Admin User`, Email: `admin@test.com`, Pass: `123456`.
    *   Click **Create Admin Account**.
3.  Land on **Dashboard**.
4.  Click **"Command Center"** in the sidebar.
    *   *Say*: "This is our Air Traffic Control. You'll see the SOS signal hit here instantly."

---

## 🎭 ACT 2: The "Fleet Ready" (Partner)
*Focus: "Zero friction for supply."*

1.  Go to **Window 2 (Partner)**.
2.  Click **Login / Sign Up**.
3.  Enter Phone: `9876543210`.
4.  Enter OTP: `123456` (Master OTP).
5.  If verified, you land on **Dashboard**.
6.  Click **"GO ONLINE"**.
    *   *Say*: "Our mechanic operates this simple app. He is now live on the grid."

---

## 🎭 ACT 3: The "Magic Moment" (Customer)
*Focus: "Help is one tap away."*

1.  Go to **Window 3 (Customer)**.
2.  Click **"SOS - Flat Tyre"** (Red Button/Card).
3.  (Optional) Click **"Tap to Speak"** and say "Flat tyre", then wait for mock AI.
4.  Click any Service to proceed (e.g., Flat Tire Repair).
5.  **Click "Confirm Location"**.
6.  **Click "Find Partner"**.
    *   *Action*: The radar starts scanning.
    *   *Say*: "I've just broadcasted an SOS. Now watch the other screens."

---

## 🎭 ACT 4: The Sync (The Climax)

**👀 Quickly switch to Window 1 (Admin)**
*   You will see **"NEW SOS"** appear at the top of the list instantly. "New Customer (Live)".

**👀 Switch to Window 2 (Partner)**
*   A **"New Job Alert"** modal pops up with a countdown.
*   *Say*: "The nearest partner gets the ping in under 50 milliseconds."
*   **Swipe/Click "Accept"**.

**👀 Switch back to Window 3 (Customer)**
*   Screen changes to **"Partner Found!"** -> **Live Tracking**.
*   *Say*: "And the loop is closed. Assignment complete."

---

## 🎭 ACT 5: Execution (Optional)
1.  **Partner App**: Click **"I've Arrived"**.
2.  **Customer App**: Status updates to "Arrived".
3.  *Say*: "Every status change is synced. No phone calls needed."

---

### 🛑 Reset for Next Demo
*   Refresh all pages.
*   The persistence is in DB, so old jobs remain in history, but UI resets for new flow.
