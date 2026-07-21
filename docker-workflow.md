# Docker CLI Workflow: Push & Teardown (Ubuntu)

Since you are using the Docker CLI on Ubuntu, here is the exact workflow to push your MERN stack images to Docker Hub and then completely obliterate the local data (containers, networks, images, and volumes) to free up storage space.

## 1. Push Images to Docker Hub

Before deleting your local setup, you'll need to tag and push your custom images (frontend and backend). MongoDB is an official image, so you don't need to push it.

### Step 1.1: Log in to Docker Hub
Run this in your terminal and enter your Docker Hub username and password (or personal access token):
```bash
docker login
```

### Step 1.2: Tag your Images
First, list your images to see their exact local names:
```bash
docker images
```
You will see images likely named `student-query-platform-frontend` and `student-query-platform-backend`. Tag them with your Docker Hub username:
```bash
# Replace <your-username> with your actual Docker Hub username
docker tag student-query-platform-backend <your-username>/query-backend:latest
docker tag student-query-platform-frontend <your-username>/query-frontend:latest
```

### Step 1.3: Push to Docker Hub
Now, upload them to your repositories:
```bash
docker push <your-username>/query-backend:latest
docker push <your-username>/query-frontend:latest
```

---

## 2. Complete Project Cleanup (Zero Storage Footprint)

Once your images are safely on Docker Hub, you can wipe the project from your Ubuntu machine. 

Make sure you are in the root directory of your project (where your `docker-compose.yml` file is located).

### Run the Ultimate Teardown Command:
```bash
docker compose down -v --rmi all
```

### What this command does:
*   **`down`**: Stops and removes all running containers and networks for this project.
*   **`-v`**: Deletes the named volumes (this permanently deletes the MongoDB database storage, `mongo-data`).
*   **`--rmi all`**: Removes all images built by or used by this compose file (including your custom Node images and the heavy Mongo image, saving you gigabytes of space).

### Verify Storage is Clean
To ensure Docker isn't hoarding any dangling or unused data across your Ubuntu system, you can run a general system prune:
```bash
docker system prune -f