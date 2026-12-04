FROM node:22-slim

RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/* \
  && corepack enable

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Generate the Prisma client (src/generated/prisma is not committed).
# A placeholder URL is enough, generate never connects to the database.
RUN DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder" \
  pnpm exec prisma generate

ENV NODE_ENV=production
EXPOSE 8001

# Apply any pending migrations, then start the API
CMD ["sh", "-c", "pnpm exec prisma migrate deploy && pnpm start"]
