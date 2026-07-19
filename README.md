# Task Management App

A small full-stack learning project for practicing local development, Docker, Amazon ECR, ECS Fargate, S3, CloudFront, and GitHub Actions.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB
- Containerization: Docker

## Project structure

```text
task-management-app/
├── frontend/
├── backend/
└── docker-compose.yml
```

## 1. Run with Docker Compose

Install Docker Desktop, then from the project root run:

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:5173
- Backend health check: http://localhost:5000/health
- MongoDB: localhost:27017

Stop the application:

```bash
docker compose down
```

Delete containers and database data:

```bash
docker compose down -v
```

## 2. Run without Docker

### Start MongoDB

Use a local MongoDB installation or MongoDB Atlas.

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Docker image commands

Build the backend image:

```bash
docker build -t task-backend:v1 ./backend
```

Run the backend image:

```bash
docker run --rm -p 5000:5000   -e MONGO_URL=mongodb://host.docker.internal:27017/taskdb   task-backend:v1
```

Build the frontend image:

```bash
docker build -t task-frontend:v1 ./frontend
```

Run the frontend image:

```bash
docker run --rm -p 8080:80 task-frontend:v1
```

Open http://localhost:8080.

## Future AWS deployment architecture

```text
React source
  -> npm run build
  -> S3
  -> CloudFront
  -> Users

Node.js source
  -> Docker image
  -> Amazon ECR
  -> ECS Fargate
  -> Application Load Balancer
  -> Users
```
