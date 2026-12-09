# GyanBook LM

**GyanBook LM** is an AI knowledge companion inspired by [NotebookLM](https://notebooklm.google.com/). Add your own sources (PDFs, websites, YouTube videos, text), then chat with them and get answers grounded in those sources, with citations. You can also turn a workspace into study material: summaries, flashcards, quizzes, mind maps and reports.

Live: https://gyanbookllm.maheshkunwar.dev

---

## Features

- **Workspaces.** Keep each topic or project in its own notebook.
- **Multiple source types.** Upload a PDF, import a website, import a YouTube transcript, or paste text or Markdown.
- **Chat with your sources.** Streaming answers built from retrieved passages (RAG) with source citations, and conversation history.
- **Learning artifacts.** Generate a summary, key takeaways, flashcards, a quiz, a mind map or a report from your sources.
- **Long-term memory.** The assistant can remember facts and preferences about you across chats (you can view, edit and delete them).
- **Authentication.** Email and password, or Google sign-in.
- **Background processing.** Parsing, chunking and embedding sources, and generating artifacts, run as background jobs.
- **Daily usage cap.** A global daily limit on AI actions protects your API bill (default 10, see `DAILY_LLM_LIMIT`).

---

## How it works

```
Browser
   │  https://your-domain
   ▼
Next.js client  ──  /api/* is proxied to  ──►  Express API  ──►  PostgreSQL (data, sessions)
   (React 19)                                      │  │  │
                                                   │  │  └──►  Pinecone   (vector search)
                                                   │  └─────►  OpenAI     (chat + embeddings)
                                                   │
                                                   └── events ──►  Inngest ── runs background jobs
                                                                     (source processing, artifacts, memory)
```

1. You add a source. The API stores it and sends an event to **Inngest**.
2. A background job extracts the text, splits it into chunks, creates embeddings with **OpenAI**, and stores the vectors in **Pinecone**.
3. When you chat, the API embeds your question, retrieves the closest chunks from Pinecone, and streams an answer from the model with citations.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS v4, shadcn/ui, TanStack Query, Zustand |
| Backend | Node.js 22, Express 5, TypeScript (run with `tsx`) |
| Database | PostgreSQL 16 with Prisma 7 |
| Auth | Better Auth (email and password, Google) |
| AI | OpenAI (`gpt-4o-mini` / `gpt-4o`, `text-embedding-3-small`), Vercel AI SDK |
| Vector store | Pinecone |
| Background jobs | Inngest |
| Memory | Mem0 |
| Content import | Firecrawl (websites), `youtube-transcript`, `unpdf` (PDFs), Tavily (web search) |
| File storage | Cloudinary |
| Package manager | pnpm 10 |
| Deployment | Docker Compose, Nginx, GitHub Actions |

---

## Project structure

```
.
├── client/                      Next.js frontend
│   ├── app/                     Routes: (auth) login/signup, (protected) dashboard, workspace, settings
│   ├── features/                auth, chat, learn, memory, sources, usage, workspace
│   ├── components/              Shared UI (shadcn/ui)
│   ├── proxy.ts                 Route guard (redirects signed-out users)
│   ├── next.config.ts           Proxies /api/* to the backend
│   └── Dockerfile
├── server/                      Express API
│   ├── src/
│   │   ├── routes/              HTTP routes
│   │   ├── controllers/         Request handlers
│   │   ├── services/            Business logic
│   │   ├── repository/          Database access (Prisma)
│   │   ├── inngest/             Background job definitions
│   │   └── lib/                 Auth, OpenAI, Pinecone, Mem0, Cloudinary, chunking, RAG, ...
│   ├── prisma/                  schema.prisma and migrations
│   └── Dockerfile
├── docker-compose.yml           Local PostgreSQL only
├── docker-compose.local.yml     Whole stack in Docker, for testing on your machine
├── docker-compose.prod.yml      Production stack for a VPS
└── .github/workflows/           CI/CD pipeline
```

---

## Getting started (local development)

### 1. Prerequisites

- [Node.js](https://nodejs.org/) 22 or newer
- [pnpm](https://pnpm.io/) 10 (`corepack enable` is enough)
- [Docker](https://www.docker.com/) (for the local database)
- Accounts and API keys for the services below

### 2. Get your API keys

| Service | Used for | Required | Get it at |
| --- | --- | --- | --- |
| OpenAI | Chat and embeddings | Yes | https://platform.openai.com/api-keys |
| Pinecone | Vector search | Yes | https://app.pinecone.io (the index is created for you) |
| Cloudinary | PDF file storage | Yes | https://cloudinary.com (create an unsigned upload preset) |
| Firecrawl | Website import | For websites | https://www.firecrawl.dev |
| Tavily | Web search | For web search | https://tavily.com |
| Mem0 | Long-term memory | For memory | https://app.mem0.ai |
| Google OAuth | "Continue with Google" | Optional | https://console.cloud.google.com/apis/credentials |

Email and password sign-in works without Google.

### 3. Clone and install

```bash
git clone https://github.com/Mahesh0426/GyanBook_LM.git
cd GyanBook_LM

cd server && pnpm install
cd ../client && pnpm install
cd ..
```

### 4. Start the database

From the project root:

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5434` (user `postgres`, password `postgres`, database `gyanbook`) and keeps the data in a Docker volume.

### 5. Configure the server

Create `server/.env`:

```env
PORT=8001
NODE_ENV=development

# Database (from step 4)
DATABASE_URL=postgresql://postgres:postgres@localhost:5434/gyanbook

# Authentication: BETTER_AUTH_URL is the address where you open the app
BETTER_AUTH_SECRET=<generate one: openssl rand -hex 32>
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# AI and data services
OPENAI_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX=gyanbookllm
MEM0_API_KEY=
FIRECRAWL_API_KEY=
TAVILY_API_KEY=

# File storage
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_UPLOAD_PRESET=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Background jobs: talk to the local Inngest dev server
INNGEST_DEV=1

# Optional: global daily limit on AI actions (default 10)
# DAILY_LLM_LIMIT=10
```

### 6. Configure the client

Create `client/.env`:

```env
# Where the Next.js server forwards /api/* calls (your backend)
API_URL=http://localhost:8001
# The address you open in the browser
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 7. Set up the database schema

```bash
cd server
pnpm exec prisma generate        # creates the Prisma client in src/generated
pnpm exec prisma migrate deploy  # creates the tables
```

### 8. Run everything

Use three terminals.

```bash
# Terminal 1: API (http://localhost:8001)
cd server
pnpm dev

# Terminal 2: background jobs (dashboard: http://localhost:8288)
npx inngest-cli@latest dev -u http://localhost:8001/api/inngest

# Terminal 3: frontend (http://localhost:3000)
cd client
pnpm dev
```

Open http://localhost:3000, create an account, create a workspace, and add a source.

> Without the Inngest dev server, the app starts but sources stay in "processing" and artifacts never finish.

---

## Environment variables

### Server (`server/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `PORT` | No | API port (default `8001`) |
| `BETTER_AUTH_SECRET` | Yes | Random secret used to sign sessions |
| `BETTER_AUTH_URL` | Yes | Public address of the app. It is also the trusted origin for sign-in |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | For Google sign-in | OAuth credentials |
| `OPENAI_API_KEY` | Yes | Chat and embeddings |
| `PINECONE_API_KEY`, `PINECONE_INDEX` | Yes | Vector store. The index is created on first use (512 dimensions, cosine) |
| `MEM0_API_KEY` | For memory | Mem0 API key |
| `FIRECRAWL_API_KEY` | For websites | Website import |
| `TAVILY_API_KEY` | For web search | Web search |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_UPLOAD_PRESET`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Yes | File uploads |
| `INNGEST_DEV` | Local only | Set to `1` to use the local Inngest dev server |
| `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY`, `INNGEST_BASE_URL` | Production | Set by `docker-compose.prod.yml` |
| `DAILY_LLM_LIMIT` | No | Global daily cap on AI actions, shared by all users (default `10`) |

### Client (`client/.env`)

| Variable | Description |
| --- | --- |
| `API_URL` | Backend address that `/api/*` requests are forwarded to |
| `NEXT_PUBLIC_APP_URL` | The public address of the app |

> Both client values are read at **build time**. If you change them in Docker, rebuild the image.

---

## Run with Docker (full stack on your machine)

To try the production-style setup (PostgreSQL, Inngest, API and client in containers) without installing anything locally except Docker:

1. Create `server/.env` as in step 5 above. The compose file overrides the database, URL and Inngest settings for you.
2. Start it:
   ```bash
   docker compose -f docker-compose.local.yml up -d --build
   ```
3. Open http://localhost:3001 (Inngest dashboard: http://localhost:8289).

This stack uses its own empty database, so sign up again. Stop it with `docker compose -f docker-compose.local.yml down`. Add `-v` to also delete its test database.

> Add `http://localhost:3001` to your Google OAuth origins and `http://localhost:3001/api/auth/callback/google` to the redirect URIs if you test Google sign-in.

---

## Deploy to a VPS

The repository includes a production setup: `docker-compose.prod.yml` runs PostgreSQL, Inngest, the API and the client. Nginx on the server handles your domain and HTTPS.

1. **DNS.** Point an `A` record for your domain at the server.
2. **Clone** the repo on the server and create two env files (never commit them):
   - `./.env`
     ```env
     DOMAIN=your-domain.com
     POSTGRES_PASSWORD=<openssl rand -hex 24>
     INNGEST_EVENT_KEY=<openssl rand -hex 32>
     INNGEST_SIGNING_KEY=<openssl rand -hex 32>
     CLIENT_PORT=3001
     ```
   - `./server/.env`: the same keys as in local development, with a **new** `BETTER_AUTH_SECRET`. `DATABASE_URL`, `BETTER_AUTH_URL` and the Inngest values are set by the compose file.
3. **Start it.**
   ```bash
   docker compose -f docker-compose.prod.yml up -d --build
   ```
4. **Nginx.** Proxy your domain to the client on `127.0.0.1:3001` (set `proxy_set_header X-Forwarded-Proto $scheme;` and `proxy_buffering off;` so login and streaming work), then add HTTPS with `certbot --nginx -d your-domain.com`.
5. **Google OAuth.** Add `https://your-domain.com` as an origin and `https://your-domain.com/api/auth/callback/google` as a redirect URI.

Only the client is published, and only on `127.0.0.1`. The API, database and Inngest stay on the private Docker network.

> Never run `docker compose down -v` in production. It deletes the database.

### Automatic deploys (GitHub Actions)

`.github/workflows/gyanbookllm.yml` runs on every push and pull request:

- **CI:** typechecks the client and server and builds both Docker images.
- **CD:** on a push to `main`, it connects to your server over SSH, runs `git pull`, rebuilds the containers and waits for the app to answer.

Add these in **Settings → Secrets and variables → Actions**:

| Secret | Value |
| --- | --- |
| `VPS_HOST` | Server IP or hostname |
| `VPS_USER` | SSH user |
| `VPS_SSH_KEY` | Private key (no passphrase) whose public key is in that user's `authorized_keys` |

Optional repository variables: `VPS_PATH` (default `/home/ubuntu/GyanBook_LM`) and `VPS_PORT` (default `22`). App secrets stay in the `.env` files on the server and are never stored in GitHub.

---

## API overview

All routes below require a signed-in user, except `/api/auth/*`.

| Route | Purpose |
| --- | --- |
| `/api/auth/*` | Sign up, sign in, Google OAuth, session (Better Auth) |
| `GET/POST /api/workspaces`, `GET/PATCH/DELETE /api/workspaces/:id` | Workspaces |
| `/api/workspaces/:id/sources` | List, create and delete sources, plus `POST /upload` (PDF), `/import/website`, `/import/youtube`, `/bulk-delete` |
| `/api/workspaces/:id/conversations` | Conversation history |
| `POST /api/workspaces/:id/chat` | Streaming chat with citations |
| `/api/workspaces/:id/artifacts` | Generate and read summaries, quizzes, flashcards, mind maps, reports |
| `/api/memory` | Long-term memories |
| `/api/usage` | Remaining daily AI quota |
| `/api/inngest` | Inngest endpoint for background jobs |

---

## Scripts

| Where | Command | What it does |
| --- | --- | --- |
| `server/` | `pnpm dev` | API with auto-restart |
| `server/` | `pnpm start` | API (used in Docker) |
| `server/` | `pnpm exec prisma migrate dev` | Create and apply a new migration while developing |
| `server/` | `pnpm exec prisma studio` | Browse the database |
| `client/` | `pnpm dev` | Next.js dev server |
| `client/` | `pnpm build` / `pnpm start` | Production build and server |
| `client/` | `pnpm lint` | ESLint |
| either | `pnpm exec tsc --noEmit` | Typecheck |

---

## Troubleshooting

| Problem | Likely cause and fix |
| --- | --- |
| `Invalid origin` on sign-in or sign-out | The address in your browser is not trusted. Set `BETTER_AUTH_URL` in `server/.env` to the address you open, and restart the API. |
| `500` and `Can't reach database server` | PostgreSQL is not running or `DATABASE_URL` points to the wrong port. Run `docker compose up -d` and check the port. |
| Sources stay in "processing" | The Inngest dev server is not running (step 8), or `INNGEST_DEV=1` is missing. |
| Memory features fail with `MEM0_API_KEY is not configured` | The variable name must be exactly `MEM0_API_KEY` (capital `KEY`). |
| `redirect_uri_mismatch` on Google sign-in | Add your URL's `/api/auth/callback/google` to the OAuth redirect URIs in Google Cloud. |
| Docker build `port is already allocated` | Another container already uses that port. Stop it or change the left side of the port mapping. |
| Client login page crashes behind Nginx | Make sure `proxy_set_header X-Forwarded-Proto $scheme;` is set and the client was built with the right `API_URL`. |
| `Daily AI limit reached` | The global `DAILY_LLM_LIMIT` is used up. It resets at 00:00 UTC; raise it in `server/.env`. |

---

## Contributing

1. Fork the repo and create a branch.
2. Run `pnpm exec tsc --noEmit` in `client/` and `server/` before you commit.
3. Open a pull request. CI must pass.

## License

ISC, as declared in the `package.json` files.
