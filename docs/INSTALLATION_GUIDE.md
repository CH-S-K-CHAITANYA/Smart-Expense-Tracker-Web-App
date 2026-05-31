# 🚀 Installation Guide

## Prerequisites

Before starting, make sure you have installed:

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node -v` and `npm -v`

2. **MongoDB** (choose one)
   - **Local**: https://www.mongodb.com/try/download/community
   - **Cloud**: https://www.mongodb.com/cloud/atlas (free tier)

3. **Git** (optional, for version control)
   - Download: https://git-scm.com/

---

## Step-by-Step Installation

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Smart-Expense-Tracker-Web-App.git
cd Smart-Expense-Tracker-Web-App
```

### 2. Setup Backend

```bash
# Navigate to server folder
cd server

# Install dependencies
npm install
```

### 3. Configure Backend Environment

Create a `.env` file in the `server` folder:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=my_super_secret_jwt_key_12345
NODE_ENV=development
```

**Note:** If using MongoDB Atlas, replace `MONGODB_URI` with your connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker
```

### 4. Setup Frontend

Open a new terminal:

```bash
# Navigate to client folder (from project root)
cd client

# Install dependencies
npm install
```

### 5. Configure Frontend Environment (Optional)

Create a `.env` file in the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

**Note:** If you used the proxy setup in vite.config.js, this is optional.

---

## Running the Application

### Option 1: Using Two Terminals

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Option 2: Using Concurrently (Optional)

You can install `concurrently` to run both with one command:

```bash
npm install -g concurrently

# From project root
concurrently "cd server && npm run dev" "cd client && npm run dev"
```

---

## Verify Installation

### Backend
- Server should start on `http://localhost:5000`
- You should see: `Server running on port 5000`
- You should see: `MongoDB Connected: ...`

### Frontend
- App should start on `http://localhost:5173`
- You should see the registration/login page

### Full Test
1. Register a new user
2. Login with credentials
3. Add a transaction
4. View dashboard

---

## Commands Reference

### Backend Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm start` | Start production server |

### Frontend Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## Troubleshooting

### MongoDB Connection Issues

**Error:** `MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution (Windows):**
```bash
# Start MongoDB service
net start MongoDB

# Or run MongoDB manually
"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
```

**Solution (Mac):**
```bash
# Start MongoDB
brew services start mongodb-community

# Or run manually
mongod
```

**Solution (Linux):**
```bash
# Start MongoDB
sudo systemctl start mongod

# Check status
sudo systemctl status mongod
```

### Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Windows
taskkill /PID <PID> /F

# Mac/Linux
kill -9 <PID>

# Or change PORT in .env
```

### Node Modules Issues

**Solution:**
```bash
# Delete and reinstall
rm -rf node_modules
rm package-lock.json
npm install
```

### CORS Errors

**Solution:** Make sure `cors` is installed and used in `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

---

## Environment Variables Explained

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/expense-tracker` |
| `JWT_SECRET` | Secret for JWT tokens | `my_secret_key_123` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

---

## Project URLs

| Service | URL |
|---------|------
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| API Docs | http://localhost:5000/api |

---

## Next Steps

1. ✅ Installation complete
2. ✅ Run the application
3. 👉 Register a new user
4. 👉 Add sample transactions
5. 👉 Set budgets
6. 👉 Explore the dashboard

See [SIMULATION_GUIDE.md](./SIMULATION_GUIDE.md) for sample data to add.