# Student Query Platform

A simple full-stack app where students can post questions and see all submitted queries in a live list.

The project uses:

- React + Vite for the frontend
- Express for the backend API
- MongoDB for storage
- Docker Compose to run everything together

## What The App Does

- Lets a user type a question into a form
- Saves the question in MongoDB
- Loads and displays all saved questions
- Uses a small REST API:
  - `GET /api/queries` to fetch all questions
  - `POST /api/queries` to create a new question

## Project Structure

- `frontend/` - React app built with Vite
- `backend/` - Express server and MongoDB connection
- `docker-compose.yml` - starts MongoDB, backend, and frontend together
- `docker-workflow.md` - Docker cleanup and image-push notes

## Prerequisites

Install these before running the project locally:

- Docker and Docker Compose
- Git
- Node.js 22+ if you want to run without Docker
- A MongoDB instance if you want to run the backend without Docker

## Run With Docker

This is the easiest way to start the app.

```bash
docker compose up --build
```

Expected ports:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`

To stop the app:

```bash
docker compose down
```

To stop it and remove the MongoDB volume too:

```bash
docker compose down -v
```

## Run Without Docker

Use this only if you want to run each part manually.

### Backend

The backend expects MongoDB at `mongodb://localhost:27017/queries` unless you set `MONGO_URI`.

```bash
cd backend
npm install
MONGO_URI=mongodb://localhost:27017/queries node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev -- --host
```

## Environment Notes

The backend reads:

- `MONGO_URI` - MongoDB connection string
- `PORT` - backend port, default is `5000`

The frontend currently calls the backend at `http://localhost:5000/api/queries`.

## How To Push This Project To A New GitHub Repo

If you want to publish this folder as a new GitHub repository, follow these steps from the project root.

### 1. Create a new empty repo on GitHub

On GitHub, create a new repository and leave it empty. Do not add a README, license, or `.gitignore` if you want to push this project exactly as it is.

### 2. Initialize git in this project folder

If this folder is not already its own git repository, run:

```bash
git init
```

If this project is already inside another git repository, open this folder as a standalone repo first or clone/copy it into a separate folder before initializing.

### 3. Check the files that will be committed

```bash
git status
```

### 4. Add and commit the project

```bash
git add .
git commit -m "Initial commit"
```

### 5. Rename the branch to main

```bash
git branch -M main
```

### 6. Add your GitHub remote

Replace the URL with your own repository URL:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
```

### 7. Push to GitHub

```bash
git push -u origin main
```

After that, future pushes are just:

```bash
git push
```

## Helpful Commands

```bash
git status
git log --oneline --max-count=5
git remote -v
```

## Common Problems

- If Docker says a port is already in use, stop the app using that port or change the port mapping in `docker-compose.yml`.
- If the frontend cannot load data, make sure the backend container is running and listening on port `5000`.
- If MongoDB data should be reset, use `docker compose down -v` to remove the volume.
