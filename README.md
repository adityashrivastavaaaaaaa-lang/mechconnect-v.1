# MechConnect 🚀

> **India's Premier Roadside Assistance Network**  
> *Built for Scale. Powered by Real-Time Sync.*

---

## 🏗️ The Validated Architecture
## Phase 1: Project Structure Setup
- [/] Create new directory structure for separated apps
- [/] Set up shared component library package
- [/] Configure build tools for each applaunch.

We use a **Single Monorepo** strategy for rapid development, designed to split into dedicated subdomains at launch.

### 🔌 Tech Stack
*   **Frontend**: React (Vite) + Tailwind CSS (Glassmorphism UI)
*   **Backend**: Node.js + Express (Central Source of Truth)
*   **Database**: MongoDB (State Persistence)
*   **Real-Time**: Socket.io (Event-Driven State Sync)

### 🌍 Application Ecosystem
1.  **Customer App** (`/customer`): SOS, Service Booking, Live Tracking, Voice Diagnostics.
2.  **Partner App** (`/partner`): Job Acceptance, Navigation, Earnings, KYC.
3.  **Admin Portal** (`/admin`): Command Center, Pricing Engine, Fleet Management.

---

## ⚡ Real-Time Sync Protocol ("Air Traffic Control")

We enforce a strict **Job State Machine** where the Backend is the absolute dictator of state.

*   **Customer** → `POST /api/jobs/sos` → Backend
*   **Backend** → `socket.emit('NEW_JOB')` → Partner
*   **Partner** → `socket.emit('ACCEPT')` → Backend
*   **Backend** → `socket.emit('JOB_ASSIGNED')` → All Apps (Customer + Partner + Admin)

*Status Flow:* `PENDING` → `ASSIGNED` → `EN_ROUTE` → `ARRIVED` → `IN_PROGRESS` → `COMPLETED`

---

## 🚀 Launch Strategy

**Development Phase (Current)**:
*   All apps run on `localhost:5173` for unified testing.
*   Entry point: `http://localhost:5173/` (Unified Landing).

**Production Phase (Go-Live)**:
*   `customer.mechconnect.in` → Serves `apps/customer`
*   `partner.mechconnect.in` → Serves `apps/partner`
*   `admin.mechconnect.in` → Serves `apps/admin` (VPN Restricted)

---

## 🛠️ Setup & Run

### 1. Start Backend (The Brain)
```bash
cd backend
npm install
npm run dev
# Runs on Port 5001 (Socket + API)
```

### 2. Start Frontend (The Interface)
```bash
cd frontend
npm install
npm run dev
# Runs on Port 5173
```

---

## 🔒 Security & Auth
*   **JWT Tokens** for all roles.
*   **Socket Authentication** handshake.
*   **Role-Based Access Control (RBAC)** enforced on Backend APIs.

---

*Verified & Ready for Pitch - 2026-01-23*
