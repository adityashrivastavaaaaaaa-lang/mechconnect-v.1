# MechConnect Deployment Guide (Separated Apps)

This guide explains how to deploy the separated MechConnect applications (Customer, Partner, Admin).

## Architecture Overview

The project is now a **Monorepo** with independent applications:
- `apps/customer-app` (Port 5174)
- `apps/partner-app` (Port 5175)
- `apps/admin-app` (Port 5176)
- `packages/shared` (Shared Component Library)

## Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run All Apps (Parallel)**
   You can run specific apps using workspace commands:
   ```bash
   npm run dev:customer
   npm run dev:partner
   npm run dev:admin
   ```

3. **Backend**
   Ensure backend is running on Port 5001:
   ```bash
   npm run dev:backend
   ```

## Production Deployment (Vercel/Render/Netlify)

Since these are separate Vite apps within a monorepo, you need to configure the **Root Directory** and **Build Commands** for each project in your deployment provider.

### 1. Customer App
- **Root Directory**: `apps/customer-app`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `cd ../.. && npm install` (to install root dependencies including shared)

### 2. Partner App
- **Root Directory**: `apps/partner-app`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `cd ../.. && npm install`

### 3. Admin App
- **Root Directory**: `apps/admin-app`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `cd ../.. && npm install`

## Shared Library Updates
Any changes in `packages/shared` will be automatically reflected in all apps during development and build, as they reference it via the monorepo workspace.
