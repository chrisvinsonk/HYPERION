# Stage 01 — Express + TypeScript API.
FROM node:26-alpine AS base

WORKDIR /app
ENV NODE_ENV=development

# Non-root user where practical (avoid hardcoded IDs that may collide).
RUN addgroup -S hyperion && \
    adduser -S -G hyperion hyperion

# Install dependencies first for better layer caching.
COPY package.json package-lock.json* ./
RUN npm ci

COPY . .

USER hyperion

EXPOSE 31000

CMD ["npm", "run", "dev"]
