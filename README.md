# 🧠 Quizz — Full Stack Quiz Platform

A production-grade quiz application built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React.js, Tailwind CSS, React Router |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB (Mongoose)                  |
| State      | React Context API + useReducer      |
| API        | RESTful APIs                        |
| Styling    | Tailwind CSS + Custom CSS           |

## 📁 Project Structure

```
quizz-app/
├── client/                  # React Frontend
│   ├── public/
│   └── src/
│       ├── components/      # Reusable UI Components
│       ├── pages/           # Page-level Components
│       ├── context/         # Global State Management
│       ├── hooks/           # Custom React Hooks
│       └── utils/           # Helper Functions
├── server/                  # Express Backend
│   ├── routes/              # API Route Definitions
│   ├── controllers/         # Business Logic
│   ├── models/              # Mongoose Schemas
│   ├── middleware/          # Auth & Error Middleware
│   ├── config/              # DB & App Config
│   └── data/                # Seed Data
├── .env.example
└── README.md
```

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Environment Variables

```bash
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

### 4. Run the App

```bash
# From root — run both concurrently
npm run dev

# OR separately:
cd server && npm run dev
cd client && npm start
```

## 🌐 API Endpoints

| Method | Endpoint                        | Description              |
|--------|----------------------------------|--------------------------|
| GET    | /api/quizzes                    | Get all quizzes           |
| GET    | /api/quizzes/:id                | Get single quiz           |
| GET    | /api/quizzes/difficulty/:level  | Filter by difficulty      |
| POST   | /api/quizzes                    | Create new quiz           |
| POST   | /api/scores                     | Submit score              |
| GET    | /api/scores/leaderboard         | Get top scores            |
| GET    | /api/scores/leaderboard/:quizId | Quiz-specific leaderboard |

## 🎮 Features

- ✅ Multiple difficulty levels (Easy / Medium / Hard)
- ✅ Per-question countdown timer
- ✅ Animated transitions between questions
- ✅ Global & quiz-specific leaderboards
- ✅ Score history
- ✅ Responsive design (mobile-first)
- ✅ REST API with proper error handling
- ✅ MongoDB with Mongoose ODM
