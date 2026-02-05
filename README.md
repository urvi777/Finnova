# 💰 FinNova

> 🏦 Manage your wealth with FinNova

**FinNova** is a personal finance application that helps users track 📊 expenses, manage 💵 budgets, and explore 📈 mutual fund options. Each user has their own secure 🔐 account—expenses and budget goals are stored per user in MongoDB. The app is built with a React + Vite frontend and an Express backend, designed to be responsive 📱 and easy to use on mobile devices.

---

## ✨ Features

| Feature | Description |
|--------|-------------|
| **🔐 Authentication** | Sign up and log in with JWT-secured sessions. User data is stored in MongoDB. |
| **👋 Personalized Home** | Time-based greetings (Good morning/afternoon/evening) and personalized dashboard. |
| **💰 Budget & Expenses** | Add, edit, and delete expenses by category. Set monthly savings goals. All amounts in Indian Rupees (₹). |
| **📊 Categories** | Default categories plus custom categories. Budget totals update automatically with expenses. |
| **📈 Mutual Funds** | Explore mutual funds with filters by category, risk, and returns. |
| **📉 Insights** | Visual charts and growth trends for your portfolio. |
| **👤 Profile** | View logged-in user name and email. Dark mode support. |
| **📱 Responsive** | Optimized for mobile devices with a clean, intuitive UI. |

---

## 🛠 Tech Stack

| Layer | Technologies |
|-------|--------------|
| **🎨 Frontend** | React 19, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React |
| **⚙️ Backend** | Node.js, Express 5 |
| **🍃 Database** | MongoDB (Mongoose) |
| **🔐 Auth** | JWT, bcryptjs |

---

## 📁 Project Structure

```
finnova-app/
├── components/          # 🧩 Reusable UI components
├── context/             # 📍 App state (auth, theme)
├── controllers/         # 🎮 API route handlers
├── middleware/          # 🛡️ Auth middleware
├── models/              # 📋 Mongoose schemas (User, Expense, BudgetSettings)
├── routes/              # 🛤️ Express routes
├── screens/             # 📱 Main app screens
├── utils/               # 🔧 Helpers (e.g. token generation)
├── server.js            # ⚡ Express server entry
├── App.tsx              # 🌟 Root React component
└── vite.config.ts       # ⚙️ Vite configuration
```

---

## 🚀 Getting Started

### Prerequisites

- ☕ **Node.js** (v18+)
- 🍃 **MongoDB** (local or MongoDB Atlas)

### Installation

1. **📥 Clone the repository**
   ```bash
   git clone <repository-url>
   cd finnova-app
   ```

2. **📦 Install dependencies**
   ```bash
   npm install
   ```

3. **⚙️ Configure environment variables**
   
   Create a `.env` file in the root:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/Finnova?appName=Cluster0
   JWT_SECRET=your-secret-key
   GEMINI_API_KEY=your-gemini-api-key  # optional
   ```

4. **▶️ Run the app**
   ```bash
   npm run dev
   ```
   This starts both the Vite dev server (frontend) and the Express backend.  
   - Frontend: http://localhost:3000  
   - Backend: http://localhost:5000 (or 5001, depending on `.env`)

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | 🚀 Start frontend and backend concurrently |
| `npm run backend` | ⚡ Start backend only |
| `npm run build` | 📦 Build frontend for production |
| `npm run preview` | 👀 Preview production build |

---

## 🔌 API Overview

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/signup` | POST | 👤 Register new user |
| `/api/auth/login` | POST | 🔑 Log in user |
| `/api/expenses` | GET, POST | 💸 List / create expenses |
| `/api/expenses/:id` | PUT, DELETE | ✏️ Update / delete expense |
| `/api/budget` | GET, PUT | 📊 Get / update budget settings (e.g. savings goal) |
| `/api/budget/goal` | DELETE | 🗑️ Clear monthly savings goal |

🔒 All expense and budget routes require a valid JWT in the `Authorization: Bearer <token>` header.
