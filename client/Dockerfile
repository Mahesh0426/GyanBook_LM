FROM node:22-slim

RUN corepack enable
WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# Next.js reads these at BUILD time (rewrites + inlined public vars),
# so they must be passed as build args.
ARG API_URL
ARG NEXT_PUBLIC_APP_URL
ENV API_URL=$API_URL \
    NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    NEXT_TELEMETRY_DISABLED=1

RUN pnpm build

ENV NODE_ENV=production
EXPOSE 3001
CMD ["pnpm", "start"]
