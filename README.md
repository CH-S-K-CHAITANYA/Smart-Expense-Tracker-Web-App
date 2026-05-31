<div align="center">

<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white"/>
<img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white"/>
<img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white"/>
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
<img src="https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
<img src="https://img.shields.io/badge/Recharts-22B5BF?style=for-the-badge&logo=react&logoColor=white"/>
<img src="https://img.shields.io/badge/JWT-Security-FFA500?style=for-the-badge"/>
<img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge"/>

<br/><br/>

# 💰 Smart Expense Tracker Web App

### Enterprise-grade MERN personal finance platform featuring real-time budget alerting, transactional analytics, category-based visualizations, and secure JWT authentication

[![License](https://img.shields.io/badge/License-CC%20BY--NC%204.0-green.svg)](LICENSE)
[![Stack](https://img.shields.io/badge/Stack-MERN-blue)]()
[![Analytics](https://img.shields.io/badge/Analytics-Recharts-success)]()
[![Auth](https://img.shields.io/badge/Auth-JWT-orange)]()
[![Database](https://img.shields.io/badge/Database-MongoDB-green)]()
[![Status](https://img.shields.io/badge/Status-Production--Ready-success)]()

<br/>

</div>

---

## 📌 Table of Contents

* [Overview](#overview)
* [Problem Statement](#problem-statement)
* [Core Features](#core-features)
* [Industry Relevance](#industry-relevance)
* [System Architecture](#system-architecture)
* [Tech Stack](#tech-stack)
* [Database Schema](#database-schema)
* [Authentication & Security](#authentication--security)
* [Project Structure](#project-structure)
* [Installation](#installation)
* [How to Run](#how-to-run)
* [API Endpoints](#api-endpoints)
* [Screenshots & Outputs](#screenshots--outputs)
* [Verification Performed](#verification-performed)
* [Learning Outcomes](#learning-outcomes)
* [Future Improvements](#future-improvements)
* [License](#license)

---

<a id="overview"></a>

## 🔍 Overview

The **Smart Expense Tracker Web App** is a full-stack MERN financial operations platform designed to provide granular control over personal and micro-business economics. 

Moving beyond traditional spreadsheet tracking, this application leverages a persistent data layer and React-based interactive dashboards to categorize cash flow, enforce hard budget constraints, trigger threshold alerts, and visualize complex spending patterns over time using Recharts. 

It highlights sophisticated software engineering practices including token-based stateless sessions, RESTful data aggregation, dynamic UI filtering, and scalable NoSQL database modeling.

---

<a id="problem-statement"></a>

## ❗ Problem Statement

Managing personal and micro-business finances introduces significant operational friction:

* **Fragmented Tracking:** Relying on memory or manual spreadsheets results in dropped transactions and inaccurate financial ledgers.
* **Lack of Analytics:** Raw transaction logs fail to convey spending velocity or categorical distribution.
* **Budget Overruns:** Without proactive alerting systems, users consistently exceed their monthly spending targets before realizing their deficit.
* **Data Portability & Security:** Financial data stored locally is vulnerable, and traditional budgeting applications often compromise user privacy or lack robust authentication.

This platform resolves these challenges by combining a **secure centralized ledger**, **dynamic visual analytics**, and an **active alert engine** to enforce financial discipline.

---

<a id="core-features"></a>

## 🚀 Core Features

### 🔐 Security & Access Control
* JWT-based registration and login flows
* Secure password hashing utilizing bcrypt
* Stateless session management and protected API routes

### 💵 Transaction Ledger (CRUD)
* Unified income and expense management
* Granular transaction tagging (amount, date, category, description)
* Multi-parameter filtering capabilities (by date range, category, type)
* Real-time ledger synchronization

### 🎯 Budget Enforcement & Alerting
* Custom monthly budget definitions per category
* Automated comparison of active expenses against defined limits
* Visual UI alerts when spending exceeds threshold boundaries

### 📊 Financial Analytics Dashboard
* Aggregated macro-metrics (Total Income, Total Expenses, Net Balance)
* `Recharts` powered interactive visualizations
* Categorical spending breakdown (Pie/Donut charts)
* Monthly cash-flow velocity tracking (Bar/Line charts)

### 💻 UI/UX Excellence
* Fully responsive layout utilizing Tailwind CSS
* Elegant toast notifications for async CRUD operations
* Modern, accessible form components and data tables

---

<a id="industry-relevance"></a>

## 🏭 Industry Relevance

| Sector | Use Case | Equivalent Enterprise Platform |
| ------ | -------- | ------------------------------ |
| **Personal Finance** | Individual budget & wealth tracking | YNAB (You Need A Budget), Mint |
| **Micro-SaaS** | Freelancer expense logging | QuickBooks Self-Employed |
| **FinTech** | Categorical spending analytics | Revolut Analytics, Monzo |
| **Operations** | Petty cash & department tracking | Expensify |

The data pipeline mirrors standard FinTech data aggregation:
```text
Transaction Ingestion → Ledger Persistence → Real-Time Aggregation → Dashboard Visualization
```

---

<a id="system-architecture"></a>

## 🏗️ System Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                    CLIENT LAYER (React + Vite)              │
│  ┌─────────────┬──────────────┬──────────────┬────────────┐ │
│  │ Auth Forms  │ Dashboard    │ Ledger UI    │ Budget     │ │
│  │ (Context    │ (Recharts)   │ (Filters/    │ Alert      │ │
│  │ Provider)   │              │ Data Tables) │ Engine     │ │
│  └─────────────┴──────────────┴──────────────┴────────────┘ │
│  State: React Hooks | HTTP Client: Axios | UI: Tailwind CSS │
└────────────────────────┬────────────────────────────────────┘
                         │ REST API (JSON / JWT Headers)
┌────────────────────────┴────────────────────────────────────┐
│              BACKEND LAYER (Express.js)                     │
│  ┌──────────────┬──────────────┬──────────────┬────────────┐│
│  │ Auth Routes  │ Transaction  │ Budget       │ Aggregation││
│  │ (/api/auth)  │ Routes       │ Routes       │ (/api/dash)││
│  └──────────────┴──────────────┴──────────────┴────────────┘│
│  Controllers: Business Logic | Middleware: Auth Verification│
└────────────────────────┬────────────────────────────────────┘
                         │ Mongoose ODM
┌────────────────────────┴────────────────────────────────────┐
│              DATA LAYER (MongoDB + Mongoose)                │
│  ┌──────────┬───────────────────┬────────────────────────┐  │
│  │ Users    │ Transactions      │ Budgets                │  │
│  │ (Auth    │ (Income/Expense   │ (Category limits       │  │
│  │ Profile) │  tracking)        │  per month/year)       │  │
│  └──────────┴───────────────────┴────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

<a id="tech-stack"></a>

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
| ----- | ---------- | ------- |
| **Frontend** | React 18+ | Component-driven UI development |
| **Routing** | React Router v6 | Client-side navigation & route guarding |
| **Styling** | Tailwind CSS | Utility-first responsive design |
| **Analytics** | Recharts | Composable SVG charting |
| **HTTP Client**| Axios | Promise-based REST communication |
| **Backend** | Express.js | Minimalist API routing framework |
| **Database** | MongoDB | Highly scalable document store |
| **ODM** | Mongoose | Schema validation & relationship mapping |
| **Auth** | JWT / bcryptjs | Stateless security & password hashing |

---

<a id="database-schema"></a>

## 🗄️ Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Transaction Model
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User'),
  type: String (Enum: 'income', 'expense'),
  amount: Number,
  category: String,
  date: Date,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Budget Model
```javascript
{
  _id: ObjectId,
  user: ObjectId (ref: 'User'),
  category: String,
  limit: Number,
  month: Number (1-12),
  year: Number,
  createdAt: Date
}
```

---

<a id="authentication--security"></a>

## 🔐 Authentication & Security

1. **Password Hashing**: Stored passwords undergo cryptographic salting and hashing via `bcrypt`.
2. **Stateless Authorization**: Upon login, a JWT containing the user ID is signed using a high-entropy secret and returned to the client.
3. **Route Protection**: The backend utilizes a custom `auth` middleware that verifies the Bearer token in the `Authorization` header before populating `req.user`.
4. **Data Isolation**: All CRUD operations inject the authenticated `req.user._id` into database queries, ensuring strict multitenant data isolation.

---

<a id="project-structure"></a>

## 📁 Project Structure

```text
Smart-Expense-Tracker-Web-App/
│
├── client/                          # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/                # Login & Registration
│   │   │   ├── Dashboard/           # Summary cards & overview
│   │   │   ├── Transactions/        # Ledger & forms
│   │   │   ├── Budget/              # Threshold management
│   │   │   ├── Charts/              # Recharts visualizations
│   │   │   └── Layout/              # Navigation & Wrappers
│   │   ├── context/                 # Global state (AuthContext)
│   │   ├── services/                # Axios API instances
│   │   ├── App.jsx                  # Root router
│   │   └── main.jsx                 # React DOM mount
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                          # Express Backend
│   ├── config/                      # DB initialization
│   ├── controllers/                 # Business logic algorithms
│   ├── middleware/                  # JWT auth & error catchers
│   ├── models/                      # Mongoose data schemas
│   ├── routes/                      # REST endpoints
│   ├── server.js                    # Application entry point
│   ├── package.json
│   └── .env.example
│
├── docs/                            # Documentation assets
├── README.md                        # Project overview
└── .gitignore                       # Git ignore patterns
```

---

<a id="installation"></a>

## ⚙️ Installation

### Prerequisites
* **Node.js** (v16+)
* **npm** or yarn
* **MongoDB** (Local Community Server or Atlas Cloud)
* **Git**

### Step 1 — Clone Repository
```powershell
git clone [https://github.com/CH-S-K-CHAITANYA/Smart-Expense-Tracker-Web-App.git](https://github.com/CH-S-K-CHAITANYA/Smart-Expense-Tracker-Web-App.git)
cd Smart-Expense-Tracker-Web-App
```

### Step 2 — Backend Setup
```powershell
cd server
npm install
copy .env.example .env
```
Configure `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

### Step 3 — Frontend Setup
Open a new terminal:
```powershell
cd client
npm install
copy .env.example .env
```
Configure `client/.env` (if utilizing Vite):
```env
VITE_API_URL=http://localhost:5000/api
```

---

<a id="how-to-run"></a>

## ▶️ How to Run

Execute these commands in two separate terminal environments:

**Terminal 1 — Backend Server**
```powershell
cd server
npm run dev
```

**Terminal 2 — Frontend App**
```powershell
cd client
npm run dev
```

### Workflow Simulation
1. Access `http://localhost:5173` and register a new financial profile.
2. Navigate to **Transactions** and log multiple income sources and expenses across various categories.
3. Navigate to **Budgets** and set a strict limit for a specific category (e.g., "Dining Out").
4. Add an expense that exceeds that limit to verify the **Alert Engine** triggers successfully.
5. Visit the **Dashboard** to view the Recharts-powered categorical breakdown and monthly cash flow trends.

---

<a id="api-endpoints"></a>

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register new user profile |
| `POST` | `/api/auth/login` | Authenticate & issue JWT |
| `GET` | `/api/auth/me` | Validate & fetch current user |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/transactions` | Fetch isolated transaction ledger |
| `GET` | `/api/transactions/:id` | Fetch specific transaction record |
| `POST` | `/api/transactions` | Log new income/expense |
| `PUT` | `/api/transactions/:id` | Update transaction details |
| `DELETE`| `/api/transactions/:id` | Purge transaction record |

### Budgets
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/budgets` | Fetch active category budgets |
| `POST` | `/api/budgets` | Instantiate or update budget limit |
| `DELETE`| `/api/budgets/:id` | Remove category budget constraint |

### Dashboard Aggregation
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/dashboard/summary` | Calculate total income/expenses/net |
| `GET` | `/api/dashboard/category-data` | Aggregate spending per category |
| `GET` | `/api/dashboard/monthly-data` | Calculate month-over-month trends |

---

<a id="screenshots--outputs"></a>

## 🖼️ Screenshots & Outputs

<div align="center">

### Authentication Flow
<img src="docs/screenshots/login.png" width="90%"/>

<br/><br/>

### Main Analytics Dashboard (Recharts)
<img src="docs/screenshots/dashboard.png" width="90%"/>

<br/><br/>

### Transaction Ledger & Filtering
<img src="docs/screenshots/transactions.png" width="90%"/>

<br/><br/>

### Budget Thresholds & Alerting
<img src="docs/screenshots/budgets.png" width="90%"/>

</div>

---

<a id="verification-performed"></a>

## ✅ Verification Performed

* **Auth Pipeline:** JWT generation, payload verification, and HTTP header injection successfully validated.
* **Data Aggregation:** MongoDB aggregation pipelines effectively sum categorical and monthly totals without crashing on null sets.
* **Database Isolation:** Confirmed users cannot query, mutate, or delete transactions mapped to differing `ObjectId`s.
* **UI Responsiveness:** Layout reflows correctly across mobile, tablet, and desktop viewports via Tailwind breakpoints.
* **Chart Rendering:** Recharts components dynamically re-render upon REST API state mutations.

---

<a id="learning-outcomes"></a>

## 🎓 Learning Outcomes

* **Full-Stack Engineering:** Architecting scalable MERN stack solutions from scratch.
* **Data Aggregation:** Utilizing MongoDB aggregation pipelines to efficiently compute statistical summaries off raw ledgers.
* **State Management:** Managing complex distributed UI state across charts, tables, and forms using React Hooks.
* **Visual Analytics:** Integrating `Recharts` for interactive, enterprise-style data visualization.
* **Security Implementations:** Securing RESTful architectures with middleware-injected JSON Web Tokens and Bcrypt.

---

<a id="future-improvements"></a>

## 🔮 Future Improvements

* [ ] **CSV Export/Import:** Allow users to download ledgers or import bank statements.
* [ ] **Recurring Transactions:** Automate monthly subscriptions and salary injections.
* [ ] **Currency Localization:** Support multi-currency accounts and real-time exchange rates.
* [ ] **Advanced Forecasting:** Utilize linear regression to predict end-of-month balances based on current velocity.
* [ ] **Dark Mode Toggle:** Implement system-aware theme switching via Tailwind.
* [ ] **OAuth Integration:** Allow single sign-on (SSO) via Google and GitHub.

---

<a id="license"></a>

## 📄 License

This project is licensed under the
[Creative Commons Attribution-NonCommercial 4.0 International License](LICENSE).

Commercial usage, SaaS redistribution,
monetization, or proprietary deployment
is prohibited without explicit written permission
from the author.

Full License:
https://creativecommons.org/licenses/by-nc/4.0/

---

<div align="center">

## 👨‍💻 Author

### **CH S K CHAITANYA**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/chskchaitanya)

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/CH-S-K-CHAITANYA)

[![GitHub stars](https://img.shields.io/github/stars/CH-S-K-CHAITANYA/Smart-Expense-Tracker-Web-App?style=social)](https://github.com/CH-S-K-CHAITANYA/Smart-Expense-Tracker-Web-App)

<br/>

⭐ If you found this project useful, consider starring the repository.

</div>