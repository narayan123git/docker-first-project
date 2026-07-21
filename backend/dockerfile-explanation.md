# Dockerfile Explanation

## Why copy only `package.json` first?
Copying only `package.json` and `package-lock.json` first helps Docker use cache efficiently.

If the full project is copied first, then even a small code change forces Docker to repeat the dependency install step. By copying package files first, Docker can reuse the `npm install` layer unless dependencies actually change.

## Why not copy the whole project first?
Docker builds images in layers. If the source code is copied before installing dependencies, any code change breaks the cache for later steps.

That means:
- change in app code -> Docker may reinstall dependencies again
- change in package files -> dependencies must be reinstalled anyway

So the order is chosen to make rebuilds faster.

## Why does Docker rerun only when I rebuild?
Changing local code does not automatically update a running container.

A container uses the code that was present when the image was built. If you want the container to see code changes, you must:
- rebuild the image, or
- mount the code into the container, or
- use a live-reload tool like nodemon

## Why `EXPOSE 5000`?
`EXPOSE 5000` tells Docker that the app listens on port 5000.

It does not publish the port to the host by itself. It is mainly:
- documentation
- metadata for tools
- a hint about which port the app uses

To make the app reachable outside the container, you still need port mapping like `-p 5000:5000`.

## Dockerfile flow

1. Start from a Node image.
2. Set `/app` as the working directory.
3. Copy dependency files first.
4. Install dependencies.
5. Copy the rest of the app.
6. Declare port 5000.
7. Start the server with `node server.js`.