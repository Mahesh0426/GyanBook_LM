# Express API only. The database (Postgres) and Inngest run separately.
#
#   Build:  docker build -t gyanbook-server .
#   Run:    docker run -d --name gyanbook-server -p 8001:8001 --env-file .env \
#             -e DATABASE_URL=postgresql://USER:PASS@host.docker.internal:5434/gyanbook \
#             gyanbook-server
#
# .env is not baked into the image (see .dockerignore); pass it at runtime.
# Inside a container "localhost" is the container itself, so DATABASE_URL must
# use host.docker.internal (DB on your machine) or the DB container's name.

FROM node:22-slim

# openssl is required by Prisma on slim images
RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && corepack enable

WORKDIR /app

# Install dependencies first so this layer is cached until the lockfile changes.
# Dev dependencies are kept on purpose: the app starts with tsx.
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Generate the Prisma client (src/generated/prisma is not committed).
# A placeholder URL is enough, generate never connects to the database.
RUN DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder" \
  pnpm exec prisma generate

ENV NODE_ENV=production \
    PORT=8001
EXPOSE 8001

CMD ["pnpm", "start"]
