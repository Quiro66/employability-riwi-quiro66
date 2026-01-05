# 🚀 Job Application Platform - Frontend

Modern, Responsive Job Board Interface for RIWI Coders
Astro • React • Tailwind CSS • Vite

## 📌 Project Overview

This project is the frontend interface for the RIWI Employability Platform. It provides an intuitive and high-performance user experience for coders to search and apply for job vacancies, and for managers and administrators to handle the talent pipeline efficiently.

Built with **Astro** for optimal performance and **React** for dynamic interactivity, the platform features a premium design powered by **Tailwind CSS**.

---

## ✨ Features

### 👥 System Roles & Views
The interface dynamically adapts based on the authenticated user's role:
- **Coder/Agent**: 
  - Browse vacancies with advanced search and filtering.
  - One-click application process (no page reloads).
  - Personal dashboard to track application statuses.
- **Manager (Gestor)**:
  - Dedicated vacancy management dashboard.
  - Quick vacancy creation form.
  - Candidate review system with status updates (Review, Accepted, Rejected).
- **Administrator**:
  - Full access to user management (List, Create, Delete).
  - Global oversight of all vacancies and applications.

### 🎨 Premium UI/UX
- **Modern Design**: Clean, professional aesthetic with subtle animations and micro-interactions.
- **Fully Responsive**: Optimized experience across mobile, tablet, and desktop devices.
- **Real-time Feedback**: Loading states, error handling, and success confirmations for all actions.
- **Dynamic Navigation**: Role-based menu items that appear/disappear based on permissions.

### 🔐 Security & Flow
- **Route Protection**: Restricted access to sensitive pages based on JWT and Roles.
- **Session Persistence**: Secure handling of authentication tokens in `localStorage`.
- **Smart Redirection**: Optimized login flow that remembers the user's intended destination.

---

## 🛠 Tech Stack

- **Framework**: [Astro](https://astro.build/) (v5+)
- **UI Library**: [React](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: React Hooks (useState, useEffect)
- **API Client**: Standardized Fetch API (centralized in `api.js`)
- **Build Tool**: Vite

---

## 🚀 Quick Start

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Copy `.env.example` to `.env` and set your API URL:
   ```env
   PUBLIC_API_URL=http://localhost:3003
   ```

3. **Start Dev Server**:
   ```bash
   npm run dev
   ```
   Access the app at: **http://localhost:4321**

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```
src/
├── components/        # React Components (UI, Forms, Lists, Dashboards)
├── layouts/           # Astro Layouts (MainLayout with CSP & SEO)
├── pages/             # Application Routes (Astro Pages)
├── services/          # API Integration & Auth Logic (api.js)
└── styles/            # Global CSS & Tailwind Configuration
```

---

## 📋 Business Rules (Frontend Logic)

1. **Authentication First**: The home page (`/`) serves as the login entry point. Unauthenticated users are redirected here.
2. **Role-Based Access**: Components like `AdminUserList` or `CreateVacancyForm` only render if the user has the required role.
3. **Seamless Applications**: Clicking "Apply" updates the UI state to "Applied" immediately after a successful API call without refreshing the page.
4. **Validation**: Forms include client-side validation to ensure data integrity before hitting the API.

---

## 🔐 API Integration

The frontend communicates with the NestJS backend through a centralized service in `src/services/api.js`. This service handles:
- Automatic inclusion of the `X-API-KEY`.
- Injection of the `Bearer` JWT token in headers for protected routes.
- Standardized error parsing and user-friendly message generation.

---

## 📦 Deliverables

- **Source Code**: Fully documented and modular repository.
- **Production Build**: Optimized static assets in the `dist/` folder.
- **Documentation**: Comprehensive README and inline code comments.
