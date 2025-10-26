# 🚀 MERN Docker App

This is a **full-stack MERN (MongoDB, Express.js, React, Node.js) application** set up with **Docker** for both **development** and **production** environments. The project allows you to run **frontend and backend in separate Docker containers**, making it easy to develop, test, and deploy.  

---

## 🏆 Features

- 🖥️ **Backend:** Node.js + Express.js API  
- ⚛️ **Frontend:** React + Vite  
- 🗄️ **Database:** MongoDB (Atlas)  
- 🐳 **Dockerized:** Separate containers for frontend and backend  
- 🔄 **Hot Reload:** Backend uses `nodemon`, frontend uses Vite dev server  
- 🔑 **Environment Variables:** `.env` support for API and DB connection  
- 📂 **Volumes:** Mounted volumes for development hot-reload  
- 🚀 **Production Ready:** Dockerfile build stages for production deployment  

---

## 📁 Project Structure

```text
project-root/
│
├─ backend/ 🏗️
│  ├─ config/
│  ├─ controllers/
│  ├─ middlewares/
│  ├─ models/
│  ├─ routes/
│  ├─ Dockerfile.backend
│  ├─ package.json
│  ├─ package-lock.json
│  └─ server.js
│
├─ frontend/ 🌐
│  ├─ public/
│  ├─ src/
│  │  ├─ App.jsx
│  │  ├─ index.css
│  │  └─ main.jsx
│  ├─ Dockerfile.frontend
│  ├─ package.json
│  ├─ package-lock.json
│  ├─ vite.config.js
│  ├─ index.html
│  ├─ eslint.config.js
│  └─ README.md
│
├─ .gitignore
├─ README.md
└─ docker-compose.yml

```

## ⚡ Getting Started
# Prerequisites

🐳 Docker installed
🐳 Docker Compose installed
🖥️ Node.js and npm (optional for local dev)
🗄️ MongoDB Atlas account

## 🛠️ Development

# 1️⃣ Clone the repo
git clone https://github.com/100NikhilBro/mern-docker-app.git
cd mern-docker-app

# 2️⃣ Create .env file in backend
PORT=5000
DATABASE_URL=<your_mongodb_atlas_connection_string>

# 3️⃣ Run Docker Compose
docker-compose up --build




