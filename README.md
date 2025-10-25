# MERN Docker App

This is a **full-stack MERN (MongoDB, Express.js, React, Node.js) application** set up with **Docker** for development and production environments. The project allows you to run both the frontend and backend inside Docker containers, making it easy to develop, test, and deploy.

---

## Features

- **Backend:** Node.js + Express.js API
- **Frontend:** React + Vite
- **Database:** MongoDB (Atlas)
- **Dockerized:** Separate containers for frontend and backend
- **Hot Reload:** Backend uses `nodemon`, frontend uses Vite dev server
- **Environment Variables:** `.env` support for API and DB connection
- **Volumes:** Mounted volumes for development hot-reload
- **Production Ready:** Dockerfile build stages for production deployment

---

## Project Structure - as u see above bro 

============================


---

## Getting Started

### **Prerequisites**
- Docker installed
- Docker Compose installed
- Node.js and npm (optional for local dev)
- MongoDB Atlas account

---

### **Development**


```bash
1. Clone the repo:
git clone https://github.com/100NikhilBro/mern-docker-app.git
cd mern-docker-app

2. Create .env files in backend:
PORT=5000
DATABASE_URL=<your_mongodb_atlas_connection_string>

3.Run Docker Compose:
docker-compose up --build

```
Access your app:
-----------------------
Frontend: http://localhost:5173
Backend: http://localhost:5000

Hot reload is enabled for both backend and frontend in development mode.


