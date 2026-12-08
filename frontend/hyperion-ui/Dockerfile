# Stage 01 — React + Vite frontend, served by Vite dev server.
FROM node:26-alpine AS base

WORKDIR /app
ENV NODE_ENV=development
ENV VITE_API_BASE_URL=http://localhost:31000

# Non-root user where practical (avoid hardcoded IDs that may collide).
RUN addgroup -S hyperion && \
    adduser -S -G hyperion hyperion

# Install dependencies first for better layer caching.
COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

# Ensure the non-root user can write (Vite cache, temp files).
RUN chown -R hyperion:hyperion /app

USER hyperion

EXPOSE 51734

# Bind 0.0.0.0 so the published Compose port reaches the dev server.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
