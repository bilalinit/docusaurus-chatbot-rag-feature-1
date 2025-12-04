---
id: 1
title: Docusaurus Chatbot RAG
stage: spec
date: 2025-12-04
surface: agent
model: gemini-1.5-flash
feature: docusaurus-chatbot-rag
branch: 1-docusaurus-chatbot-rag
user:
  name: unknown
command: "/sp.specify"
labels:
  - specification
links:
  spec: specs/1-docusaurus-chatbot-rag/spec.md
  ticket: null
  adr: null
  pr: null
files_yaml:
  - specs/1-docusaurus-chatbot-rag/spec.md
  - specs/1-docusaurus-chatbot-rag/checklists/requirements.md
tests_yaml: []
prompt_text: |
  # Docusaurus RAG Chatbot Project - Complete Specifications

  > **Last Updated:** December 3, 2025  
  > **Purpose:** Complete technical specifications for recreating the entire project from scratch

  ---

  ## 📋 Table of Contents

  - [1. Project Overview](#1-project-overview)
  - [2. Architecture](#2-architecture)
  - [3. Technology Stack](#3-technology-stack)
  - [4. Directory Structure](#4-directory-structure)
  - [5. Backend Service (Python/FastAPI)](#5-backend-service-pythonfastapi)
  - [6. Auth Server (Node.js/Better Auth)](#6-auth-server-nodejsbetter-auth)
  - [7. Frontend (Docusaurus)](#7-frontend-docusaurus)
  - [8. Database Schemas](#8-database-schemas)
  - [9. API Endpoints](#9-api-endpoints)
  - [10. Environment Configuration](#10-environment-configuration)
  - [11. Component Specifications](#11-component-specifications)
  - [12. Setup and Deployment](#12-setup-and-deployment)
  - [13. Features and Functionality](#13-features-and-functionality)

  ---

  ## 1. Project Overview

  A comprehensive **documentation and book platform** built with Docusaurus, featuring an **AI-powered RAG (Retrieval-Augmented Generation) chatbot** with **user authentication** and **personalized responses**.

  ### Key Features

  - 📚 **Docusaurus Documentation Site** - Modern, fast, SEO-optimized static site
  - 🤖 **AI RAG Chatbot** - Intelligent assistant using Google Gemini and Qdrant vector DB
  - 📝 **Text Selection Query** - Select any text and ask the AI about it
  - 🔐 **User Authentication** - JWT-based auth with Better Auth
  - 👤 **User Profiling** - Background questionnaire for personalized AI responses
  - 💬 **Chat History** - Persistent conversation history per user
  - 🎨 **Modern UI** - Glassmorphism design with dark mode support
  - 📱 **Responsive Design** - Works on mobile and desktop
  - 🚀 **GitHub Pages Ready** - Automated CI/CD deployment

  ### Project Scope

  This is a **Panaversity AI program** project worth **200/300 points** covering:
  - Base Functionality (100 points)
  - RAG Chatbot (40 points)
  - Authentication & Profiling (50 points bonus)
  - Reusable Intelligence Docs (50 points bonus)

  ---

  ## 2. Architecture

  ### System Architecture

  ```mermaid
  graph TB
      User[User Browser] <-->|HTTP/React| Frontend[Docusaurus Frontend :3000]
      Frontend <-->|REST API| Backend[FastAPI Backend :8000]
      Frontend <-->|Auth API| AuthServer[Better Auth Server :3001]
      
      Backend -->|Query/Insert| Qdrant[Qdrant Cloud Vector DB]
      Backend -->|Embeddings & LLM| Gemini[Google Gemini API]
      Backend -->|Chat History| PostgresBackend[(PostgreSQL - Neon)]
      
      AuthServer -->|User DB| PostgresAuth[(PostgreSQL - Neon)]
      
      style Frontend fill:#4A90E2,color:#fff
      style Backend fill:#50C878,color:#fff
      style AuthServer fill:#FF6B6B,color:#fff
      style Qdrant fill:#9B59B6,color:#fff
      style Gemini fill:#F39C12,color:#fff
  ```

  ### Service Communication Flow

  1. **User Authentication:**
     ```
     User → Frontend → Auth Server → PostgreSQL
     ← Session Cookie ← Auth Server ← Frontend
     ```

  2. **RAG Chat Query:**
     ```
     User → Frontend → Backend (JWT validate) → 
     → Gemini (embedding) → Qdrant (vector search) → 
     → Gemini (LLM) → Backend → Frontend → User
     ```

  3. **Chat History:**
     ```
     Backend → PostgreSQL (save chat) → Backend
     Frontend → Backend → PostgreSQL (fetch history)
     ```

  ---

  ## 3. Technology Stack

  ### Backend
  - **Runtime:** Python 3.12+
  - **Framework:** FastAPI 0.122.0+
  - **AI/ML:**
    - `google-generativeai` 0.8.5+ (Gemini embeddings & LLM)
    - `openai-agents` 0.6.1+ (Agent framework with guardrails)
    - `qdrant-client` 1.16.1+ (Vector database)
  - **Database:** 
    - `psycopg2` 2.9.11+ (PostgreSQL driver)
  - **Authentication:**
    - `pyjwt` 2.8.0+ (JWT token handling)
    - `bcrypt` 4.1.2+ (Password hashing)
  - **Server:** `uvicorn` 0.38.0+
  - **Utils:** `python-dotenv` 1.0.0+
  - **Package Manager:** `uv` (Python package manager)

  ### Auth Server
  - **Runtime:** Node.js 20+
  - **Framework:** Express 4.21.2+
  - **Authentication:** Better Auth 1.0.7+
  - **Database:**
    - `kysely` 0.28.8+ (TypeScript SQL query builder)
    - `pg` 8.16.3+ (PostgreSQL client)
  - **Utils:** 
    - TypeScript 5.7.2+
    - `tsx` 4.19.2+ (TypeScript executor)
    - `cors` 2.8.5+
    - `dotenv` 16.4.7+

  ### Frontend
  - **Framework:** Docusaurus 3.9.2
  - **UI Library:** React 19.0.0
  - **Language:** TypeScript 5.6.2
  - **Styling:** CSS Modules
  - **Build Tool:** Webpack (via Docusaurus)
  - **Markdown:** MDX 3.0.0+
  - **Syntax Highlighting:** Prism React Renderer 2.3.0+

  ### External Services
  - **Vector Database:** Qdrant Cloud (free tier)
  - **PostgreSQL:** Neon Serverless (free tier)
  - **AI Service:** Google Gemini API (2.5 Flash model)
  - **Deployment:** GitHub Pages

  ---

  ## 4. Directory Structure

  ```
  docusaurus/                              # Root directory
  │
  ├── .github/                             # GitHub Actions CI/CD
  │   └── workflows/
  │       └── deploy.yml                   # Automated deployment to GitHub Pages
  │
  ├── backend/                             # Python FastAPI backend
  │   ├── backend/                         # Core logic modules
  │   │   ├── __pycache__/                 # Python cache
  │   │   ├── database.py                  # DB & Qdrant clients, embeddings
  │   │   └── ingest.py                    # Document ingestion script
  │   │
  │   ├── src/backend/                     # Main application
  │   │   ├── __init__.py                  # Package initializer
  │   │   ├── main.py                      # FastAPI app with API endpoints
  │   │   └── inspect_guardrail.py         # Guardrail testing utility
  │   │
  │   ├── .venv/                           # Python virtual environment
  │   ├── .env                             # Backend environment variables (SECRET)
  │   ├── .gitignore                       # Git ignore rules
  │   ├── .python-version                  # Python version specification
  │   ├── database_schema.sql              # PostgreSQL schema for chat history
  │   ├── pyproject.toml                   # Python dependencies (uv format)
  │   ├── uv.lock                          # Lock file for dependencies
  │   ├── claude.md                        # Developer notes
  │   └── README.md                        # Backend documentation
  │
  ├── auth-server/                         # Node.js Better Auth server
  │   ├── src/                             # Source files
  │   │   ├── auth.ts                      # Better Auth configuration
  │   │   ├── server.ts                    # Express server
  │   │   ├── test-db.ts                   # DB connection test
  │   │   ├── run-migration.ts             # Migration runner
  │   │   └── run-migration-002.ts         # Migration 002 runner
  │   │   └── run-migration-003.ts         # Migration 003 runner
  │   │
  │   ├── migrations/                      # Database migrations
  │   │   ├── 001_init.sql                 # Initial Better Auth schema
  │   │   ├── 002_add_token_to_session.sql # Add token column
  │   │   └── 003_add_learning_preferences.sql # Add learning fields
  │   │
  │   ├── node_modules/                    # NPM dependencies
  │   ├── .env                             # Auth server env variables (SECRET)
  │   ├── .env.example                     # Example env file
  │   ├── .gitignore                       # Git ignore rules
  │   ├── package.json                     # Node dependencies
  │   ├── package-lock.json                # NPM lock file
  │   ├── tsconfig.json                    # TypeScript configuration
  │   └── README.md                        # Auth server documentation
  │
  ├── test-docs/                           # Docusaurus frontend
  │   ├── .docusaurus/                     # Build cache (generated)
  │   │
  │   ├── blog/                            # Blog posts (Markdown)
  │   │   ├── 2019-05-28-first-blog-post.md
  │   │   ├── 2019-05-29-long-blog-post.md
  │   │   ├── 2021-08-01-mdx-blog-post.mdx
  │   │   ├── 2021-08-26-welcome/
  │   │   ├── authors.yml
  │   │   └── tags.yml
  │   │
  │   ├── docs/                            # Documentation content (Markdown)
  │   │   ├── tutorial-basics/             # Basic tutorials
  │   │   ├── tutorial-extras/             # Advanced tutorials
  │   │   ├── intro.md                     # Introduction
  │   │   ├── assessments.md               # Assessment guidelines
  │   │   ├── economy-jetson-student-kit.md
  │   │   ├── hardware-requirements.md
  │   │   ├── latency-trap.md
  │   │   ├── learning-outcomes.md
  │   │   ├── module-1-ros2.md
  │   │   ├── module-2-gazebo-unity.md
  │   │   ├── module-3-nvidia-isaac.md
  │   │   ├── module-4-vla.md
  │   │   ├── physical-ai-humanoid-robotics.md
  │   │   ├── quarter-overview.md
  │   │   ├── weekly-breakdown.md
  │   │   └── why-physical-ai-matters.md
  │   │
  │   ├── src/                             # React source code
  │   │   ├── components/                  # React components
  │   │   │   ├── AuthForms/              # Authentication forms
  │   │   │   │   ├── index.tsx           # SignIn/SignUp components
  │   │   │   │   ├── AuthForms.module.css
  │   │   │   │   └── auth.module.css
  │   │   │   │
  │   │   │   ├── ChatBot/                # AI chatbot widget
  │   │   │   │   ├── index.tsx           # Main chatbot component
  │   │   │   │   ├── ChatHistory.tsx     # Chat history sidebar
  │   │   │   │   └── ChatBot.module.css  # Styles
  │   │   │   │
  │   │   │   └── HomepageFeatures/       # Landing page features
  │   │   │       ├── index.tsx
  │   │   │       └── styles.module.css
  │   │   │
  │   │   ├── css/                         # Global styles
  │   │   │   └── custom.css               # Custom CSS variables
  │   │   │
  │   │   ├── pages/                       # Docusaurus pages
  │   │   │   ├── index.tsx                # Home page
  │   │   │   ├── index.module.css
  │   │   │   ├── auth.tsx                 # Authentication page
  │   │   │   ├── auth.module.css
  │   │   │   ├── profile.tsx              # User profile page
  │   │   │   ├── profile.module.css
  │   │   │   └── markdown-page.md         # Example Markdown page
  │   │   │
  │   │   └── theme/                       # Theme customization
  │   │       └── Layout/                  # Custom layout wrapper
  │   │
  │   ├── static/                          # Static assets
  │   │   ├── img/                         # Images
  │   │   └── ...
  │   │
  │   ├── lib/                             # Library code (Better Auth client)
  │   │
  │   ├── node_modules/                    # NPM dependencies
  │   ├── .env                             # Frontend env variables (SECRET)
  │   ├── .env.example                     # Example env file
  │   ├── .gitignore                       # Git ignore rules
  │   ├── docusaurus.config.ts             # Docusaurus configuration
  │   ├── sidebars.ts                      # Sidebar configuration
  │   ├── package.json                     # Node dependencies
  │   ├── package-lock.json                # NPM lock file
  │   ├── tsconfig.json                    # TypeScript configuration
  │   ├── claude.md                        # Developer notes
  │   └── README.md                        # Frontend documentation
  │
  ├── antigravity/                         # Antigravity agent workspace
  │   └── .agent/
  │
  ├── BETTER_AUTH_SETUP.md                 # Better Auth setup guide
  ├── intelligence_documentation.md        # Reusable agent patterns
  ├── final.md                             # Project summary (old)
  ├── readme.md                            # Main project README
  ├── setup.ps1                            # PowerShell setup script
  └── final-specs.md                       # THIS FILE - Complete specs

  ---

  ## 5. Backend Service (Python/FastAPI)

  ### 5.1 File: `backend/pyproject.toml`

  **Purpose:** Python project configuration and dependencies using `uv` package manager.

  ```toml
  [project]
  name = "backend"
  version = "0.1.0"
  description = "Add your description here"
  readme = "README.md"
  authors = [
      { name = "bilalinit", email = "ahmedbilalyt20@gmail.com" }
  ]
  requires-python = ">=3.12"
  dependencies = [
      "fastapi>=0.122.0",
      "openai-agents>=0.6.1",
      "openai>=1.59.6",
      "psycopg2>=2.9.11",
      "qdrant-client>=1.16.1",
      "uvicorn>=0.38.0",
      "python-dotenv>=1.0.0",
      "pyjwt>=2.8.0",
      "passlib>=1.7.4",
      "bcrypt>=4.1.2",
      "google-generativeai>=0.8.5",
  ]

  [project.scripts]
  backend = "backend:main"

  [build-system]
  requires = ["uv_build>=0.8.14,<0.9.0"]
  build-backend = "uv_build"
  ```

  ### 5.2 File: `backend/backend/database.py`

  **Purpose:** Database clients, Qdrant client, embedding generation, chat history functions.

  **Key Functions:**
  - `initialize_clients()` - Initialize Gemini and Qdrant
  - `get_db_connection()` - PostgreSQL connection
  - `get_embedding(text: str)` - Generate Gemini embeddings (768-dim)
  - `get_chat_history(user_id: str, limit: int)` - Fetch user chat history
  - `save_chat_message(user_id: str, message: str, response: str)` - Save chat

  **Models Used:**
  - Embedding Model: `models/text-embedding-004` (Gemini)
  - Task Type: `retrieval_document`

  **Connection Pool:**
  - PostgreSQL SimpleConnectionPool (1-10 connections)

  ### 5.3 File: `backend/backend/ingest.py`

  **Purpose:** Document ingestion script to populate Qdrant vector database.

  **Collection Configuration:**
  - Collection Name: `book_content`
  - Vector Size: 768 dimensions
  - Distance Metric: Cosine similarity

  **Process:**
  1. Recreates Qdrant collection
  2. Walks through `../test-docs/docs` directory
  3. Reads all `.md` files
  4. Chunks content into 1000-character segments
  5. Generates embeddings via Gemini
  6. Upserts to Qdrant with payload:
     - `filename`: Full file path
     - `text`: Chunk content
     - `chunk_number`: Position in document

  **Usage:**
  ```bash
  cd backend
  uv run python backend/ingest.py --docs_path ../test-docs/docs
  ```

  ### 5.4 File: `backend/src/backend/main.py`

  **Purpose:** Main FastAPI application with RAG agent, guardrails, and API endpoints.

  #### 5.4.1 OpenAI Agents Configuration

  ```python
  # Using Google Gemini via OpenAI-compatible API
  client = AsyncOpenAI(
      api_key=GEMINI_API_KEY,
      base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
  )

  model = OpenAIChatCompletionsModel(
      model="gemini-2.5-flash",
      openai_client=client
  )

  config = RunConfig(
      model=model,
      model_provider=client,
  )
  ```

  #### 5.4.2 Guardrail Agents

  **Content Safety Guardrail:**
  - Detects prohibited content (politics, sexual, personal data)
  - Returns: `ContentCheckOutput` with `is_prohibited`, `category`, `reasoning`

  **Topic Relevance Guardrail:**
  - Determines if query is book-related or general chat
  - Returns: `TopicCheckOutput` with `is_book_related`, `is_general_chat`, `reasoning`

  #### 5.4.3 Dynamic Instructions (Personalization)

  Builds personalized system prompts based on user profile:
  - Programming experience level
  - Education level
  - Software/hardware/robotics background

  #### 5.4.4 RAG Pipeline

  ```python
  # 1. Generate query embedding
  query_embedding = get_embedding(user_query)

  # 2. Search Qdrant for relevant context
  search_results = qdrant_client.search(
      collection_name="book_content",
      query_vector=query_embedding,
      limit=5,
      score_threshold=0.7
  )

  # 3. Build context from search results
  context_text = "\n\n".join([f"Context {i+1}:\n{hit.payload['text']}" 
                               for i, hit in enumerate(search_results)])

  # 4. Augment prompt with context + user background
  instructions = f"""You are an AI tutor for Physical AI and Robotics.

  ## Context from the book:
  {context_text}

  ## User Background:
  {user_background_text}

  ## Guidelines:
  - Answer based on context provided
  - Adapt explanations to user's background
  - If insufficient context, say so politely
  """

  # 5. Generate response via Gemini agent
  response = await rag_agent.run(user_query, instructions)
  ```

  #### 5.4.5 Pydantic Models

  ```python
  class ChatInput(BaseModel):
      user_query: str
      selected_text: Optional[str] = None
      chat_history: Optional[List[Message]] = []

  class AgentResponse(BaseModel):
      output: str
      chat_id: Optional[int] = None

  class Message(BaseModel):
      role: str
      content: str
  ```

  #### 5.4.6 Authentication Dependency

  ```python
  def get_current_user(request: Request):
      """Validates JWT token from Authorization header or cookie."""
      token = None
      
      # Try Authorization header first
      auth_header = request.headers.get("Authorization")
      if auth_header and auth_header.startswith("Bearer "):
          token = auth_header.split(" ")[1]
      
      # Fallback to cookie
      if not token:
          token = request.cookies.get("better-auth.session_token")
      
      if not token:
          raise HTTPException(status_code=401, detail="Not authenticated")
      
      # Decode JWT and validate
      # Returns user dict with id, email, etc.
  ```

  ### 5.5 File: `backend/database_schema.sql`

  **Purpose:** PostgreSQL schema for chat history (used by backend).

  ```sql
  -- Users table (for reference, primarily managed by auth-server)
  CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      user_background JSONB,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

  -- Chat history table
  CREATE TABLE IF NOT EXISTS chat_history (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      message TEXT NOT NULL,
      response TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_chat_history_user_id ON chat_history(user_id);
  ```

  **Note:** In practice, the auth-server uses Better Auth's own schema in a separate `user` table. This schema is for backward compatibility or alternative auth methods.

  ---

  ## 6. Auth Server (Node.js/Better Auth)

  ### 6.1 File: `auth-server/package.json`

  ```json
  {
    "name": "auth-server",
    "version": "1.0.0",
    "description": "Better Auth authentication server for RAG chatbot",
    "type": "module",
    "main": "dist/server.js",
    "scripts": {
      "dev": "tsx watch src/server.ts",
      "build": "tsc",
      "start": "node dist/server.js"
    },
    "dependencies": {
      "better-auth": "^1.0.7",
      "cors": "^2.8.5",
      "dotenv": "^16.4.7",
      "express": "^4.21.2",
      "kysely": "^0.28.8",
      "pg": "^8.16.3"
    },
    "devDependencies": {
      "@types/cors": "^2.8.17",
      "@types/express": "^5.0.0",
      "@types/node": "^22.10.2",
      "@types/pg": "^8.11.10",
      "tsx": "^4.19.2",
      "typescript": "^5.7.2"
    },
    "browserslist": {
      "production": [">0.5%", "not dead", "not op_mini all"],
      "development": ["last 3 chrome version", "last 3 firefox version", "last 5 safari version"]
    },
    "engines": {
      "node": ">=20.0"
    }
  }
  ```

  ### 6.2 File: `auth-server/src/auth.ts`

  **Purpose:** Better Auth configuration.

  ```typescript
  import { betterAuth } from "better-auth";
  import { Pool } from "pg";
  import dotenv from "dotenv";

  dotenv.config();

  const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
          rejectUnauthorized: false
      }
  });

  export const auth = betterAuth({
      database: pool,
      emailAndPassword: {
          enabled: true,
          autoSignIn: true,
      },
      user: {
          additionalFields: {
              softwareBackground: { type: "string", required: false },
              hardwareBackground: { type: "string", required: false },
              educationLevel: { type: "string", required: false },
              programmingExperience: { type: "string", required: false },
              roboticsBackground: { type: "string", required: false },
          },
      },
      trustedOrigins: [
          "http://localhost:3000",
          "http://localhost:8000",
          "http://localhost:5173",
      ],
  });
  ```

  ### 6.3 File: `auth-server/src/server.ts`

  **Purpose:** Express server hosting Better Auth endpoints.

  **Key Endpoints:**
  - `GET /` - Health check
  - `ALL /api/auth/*` - Better Auth handler (sign-up, sign-in, sign-out, session)
  - `GET /api/user/me` - Get current user
  - `POST /api/user/update` - Update user profile

  **CORS Configuration:**
  - Origins: localhost:3000, localhost:8000, localhost:5173
  - Credentials: enabled

  **Port:** 3001

  ### 6.4 File: `auth-server/migrations/001_init.sql`

  **Purpose:** Initial Better Auth database schema.

  ```sql
  -- User table
  CREATE TABLE IF NOT EXISTS "user" (
      "id" TEXT PRIMARY KEY,
      "email" TEXT NOT NULL UNIQUE,
      "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
      "name" TEXT NOT NULL,
      "image" TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "softwareBackground" TEXT,
      "hardwareBackground" TEXT
  );

  -- Session table
  CREATE TABLE IF NOT EXISTS "session" (
      "id" TEXT PRIMARY KEY,
      "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
      "expiresAt" TIMESTAMP NOT NULL,
      "ipAddress" TEXT,
      "userAgent" TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
  );

  -- Account table (for OAuth)
  CREATE TABLE IF NOT EXISTS "account" (
      "id" TEXT PRIMARY KEY,
      "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
      "accountId" TEXT NOT NULL,
      "providerId" TEXT NOT NULL,
      "accessToken" TEXT,
      "refreshToken" TEXT,
      "accessTokenExpiresAt" TIMESTAMP,
      "refreshTokenExpiresAt" TIMESTAMP,
      "scope" TEXT,
      "password" TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE("providerId", "accountId")
  );

  -- Verification table
  CREATE TABLE IF NOT EXISTS "verification" (
      "id" TEXT PRIMARY KEY,
      "identifier" TEXT NOT NULL,
      "value" TEXT NOT NULL,
      "expiresAt" TIMESTAMP NOT NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
  );

  -- Indexes
  CREATE INDEX IF NOT EXISTS "idx_session_userId" ON "session"("userId");
  CREATE INDEX IF NOT EXISTS "idx_account_userId" ON "account"("userId");
  CREATE INDEX IF NOT EXISTS "idx_verification_identifier" ON "verification"("identifier");
  ```

  ### 6.5 File: `auth-server/migrations/002_add_token_to_session.sql`

  ```sql
  -- Add token column to session table
  ALTER TABLE "session" ADD COLUMN IF NOT EXISTS "token" TEXT;
  ```

  ### 6.6 File: `auth-server/migrations/003_add_learning_preferences.sql`

  ```sql
  -- Add learning preference fields to user table
  ALTER TABLE "user" 
      ADD COLUMN IF NOT EXISTS "educationLevel" TEXT,
      ADD COLUMN IF NOT EXISTS "programmingExperience" TEXT,
      ADD COLUMN IF NOT EXISTS "roboticsBackground" TEXT;
  ```

  ---

  ## 7. Frontend (Docusaurus)

  ### 7.1 File: `test-docs/package.json`

  ```json
  {
    "name": "test-docs",
    "version": "0.0.0",
    "private": true,
    "scripts": {
      "docusaurus": "docusaurus",
      "start": "docusaurus start",
      "build": "docusaurus build",
      "swizzle": "docusaurus swizzle",
      "deploy": "docusaurus deploy",
      "clear": "docusaurus clear",
      "serve": "docusaurus serve",
      "write-translations": "docusaurus write-translations",
      "write-heading-ids": "docusaurus write-heading-ids",
      "typecheck": "tsc"
    },
    "dependencies": {
      "@docusaurus/core": "3.9.2",
      "@docusaurus/preset-classic": "3.9.2",
      "@mdx-js/react": "^3.0.0",
      "@types/better-sqlite3": "^7.6.13",
      "better-auth": "^1.4.4",
      "clsx": "^2.0.0",
      "pg": "^8.16.3",
      "prism-react-renderer": "^2.3.0",
      "react": "^19.0.0",
      "react-dom": "^19.0.0"
    },
    "devDependencies": {
      "@docusaurus/module-type-aliases": "3.9.2",
      "@docusaurus/tsconfig": "3.9.2",
      "@docusaurus/types": "3.9.2",
      "typescript": "~5.6.2"
    },
    "browserslist": {
      "production": [">0.5%", "not dead", "not op_mini all"],
      "development": ["last 3 chrome version", "last 3 firefox version", "last 5 safari version"]
    },
    "engines": {
      "node": ">=20.0"
    }
  }
  ```

  ### 7.2 File: `test-docs/docusaurus.config.ts`

  **Key Configuration:**

  ```typescript
  const config: Config = {
    title: 'My Site',
    tagline: 'Dinosaurs are cool',
    favicon: 'img/favicon.ico',
    
    future: {
      v4: true, // Docusaurus v4 compatibility
    },
    
    url: 'https://YOUR_USERNAME.github.io',
    baseUrl: '/', // Change to '/YOUR_REPO_NAME/' for GitHub Pages
    
    organizationName: 'YOUR_USERNAME',
    projectName: 'YOUR_REPO_NAME',
    
    onBrokenLinks: 'throw',
    
    i18n: {
      defaultLocale: 'en',
      locales: ['en'],
    },
    
    presets: [
      [
        'classic',
        {
          docs: {
            sidebarPath: './sidebars.ts',
            editUrl: 'https://github.com/...',
          },
          blog: {
            showReadingTime: true,
            feedOptions: { type: ['rss', 'atom'], xslt: true },
          },
          theme: {
            customCss: './src/css/custom.css',
          },
        },
      ],
    ],
    
    themeConfig: {
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'My Site',
        logo: { alt: 'My Site Logo', src: 'img/logo.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'tutorialSidebar', position: 'left', label: 'Tutorial' },
          { to: '/blog', label: 'Blog', position: 'left' },
          { href: 'https://github.com/...', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        // ... footer configuration
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    },
  };
  ```

  ### 7.3 Component: `test-docs/src/components/ChatBot/index.tsx`

  **Purpose:** Main AI chatbot component with floating button and chat window.

  **Features:**
  - Floating chat button
  - Chat window with messages
  - Text selection tooltip
  - Message input
  - Chat history panel toggle
  - Session storage persistence
  - Auto-scroll

  **State:**
  ```typescript
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  ```

  **API Integration:**
  ```typescript
  const response = await fetch(`${apiUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
          user_query: userMessage,
          selected_text: contextText || undefined,
          chat_history: chatHistory,
      }),
      credentials: 'include', // Send session cookie
  });
  ```

  **Props:**
  ```typescript
  interface ChatBotProps {
      apiUrl?: string; // Default: 'http://localhost:8000'
  }
  ```

  ### 7.4 Component: `test-docs/src/components/ChatBot/ChatHistory.tsx`

  **Purpose:** Chat history sidebar for viewing past conversations.

  **Features:**
  - Fetches chat history from backend
  - Displays list of past chats
  - Click to load chat
  - New chat button
  - Delete chat functionality

  ### 7.5 Component: `test-docs/src/components/AuthForms/index.tsx`

  **Purpose:** Authentication forms for sign-in and sign-up.

  **Features:**
  - Sign In form (email, password)
  - Sign Up form (email, password, name, background questionnaire)
  - Better Auth integration
  - Form validation
  - Session management

  **Background Questionnaire Fields:**
  - Software Background (text)
  - Hardware Background (text)
  - Education Level (dropdown: High School, Bachelor's, Master's, PhD, Other)
  - Programming Experience (dropdown: Beginner, Intermediate, Advanced, Expert)
  - Robotics Background (text)

  ### 7.6 Page: `test-docs/src/pages/auth.tsx`

  **Purpose:** Authentication page route at `/auth`.

  **Renders:** `<AuthForms />` component

  ### 7.7 Page: `test-docs/src/pages/profile.tsx`

  **Purpose:** User profile page for viewing/editing user information.

  **Features:**
  - Display user info
  - Edit profile
  - Update background preferences
  - Sign out

  ### 7.8 Page: `test-docs/src/pages/index.tsx`

  **Purpose:** Home page/landing page.

  **Features:**
  - Hero section
  - Feature highlights
  - Link to documentation

  ### 7.9 Custom Layout: `test-docs/src/theme/Layout/`

  **Purpose:** Custom Docusaurus layout wrapper to inject ChatBot component globally.

  **Implementation:**
  ```tsx
  import Layout from '@theme-original/Layout';
  import ChatBot from '@site/src/components/ChatBot';

  export default function LayoutWrapper(props) {
    return (
      <>
        <Layout {...props} />
        <ChatBot apiUrl="http://localhost:8000" />
      </>
    );
  }
  ```

  ---

  ## 8. Database Schemas

  ### 8.1 Backend Database (Neon PostgreSQL)

  **Used by:** Python backend for chat history

  ```sql
  -- Users table (optional, if not using Better Auth)
  CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      user_background JSONB,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

  -- Chat history table
  CREATE TABLE IF NOT EXISTS chat_history (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      message TEXT NOT NULL,
      response TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE INDEX IF NOT EXISTS idx_chat_history_user_id ON chat_history(user_id);
  ```

  ### 8.2 Auth Database (Neon PostgreSQL)

  **Used by:** Better Auth server for authentication

  ```sql
  -- User table
  CREATE TABLE IF NOT EXISTS "user" (
      "id" TEXT PRIMARY KEY,
      "email" TEXT NOT NULL UNIQUE,
      "emailVerified" BOOLEAN NOT NULL DEFAULT FALSE,
      "name" TEXT NOT NULL,
      "image" TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "softwareBackground" TEXT,
      "hardwareBackground" TEXT
  );

  -- Session table
  CREATE TABLE IF NOT EXISTS "session" (
      "id" TEXT PRIMARY KEY,
      "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
      "expiresAt" TIMESTAMP NOT NULL,
      "ipAddress" TEXT,
      "userAgent" TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
  );

  -- Account table (for OAuth providers)
  CREATE TABLE IF NOT EXISTS "account" (
      "id" TEXT PRIMARY KEY,
      "userId" TEXT NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
      "accountId" TEXT NOT NULL,
      "providerId" TEXT NOT NULL,
      "accessToken" TEXT,
      "refreshToken" TEXT,
      "accessTokenExpiresAt" TIMESTAMP,
      "refreshTokenExpiresAt" TIMESTAMP,
      "scope" TEXT,
      "password" TEXT,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE("providerId", "accountId")
  );

  -- Verification table
  CREATE TABLE IF NOT EXISTS "verification" (
      "id" TEXT PRIMARY KEY,
      "identifier" TEXT NOT NULL,
      "value" TEXT NOT NULL,
      "expiresAt" TIMESTAMP NOT NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
      "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
  );

  -- Indexes
  CREATE INDEX IF NOT EXISTS "idx_session_userId" ON "session"("userId");
  CREATE INDEX IF NOT EXISTS "idx_account_userId" ON "account"("userId");
  CREATE INDEX IF NOT EXISTS "idx_verification_identifier" ON "verification"("identifier");
  ```

  ### 8.3 Qdrant Vector Database

  **Collection:** `book_content`

  **Configuration:**
  - Vector size: 768 dimensions
  - Distance metric: Cosine similarity
  - Payload structure:
    ```json
    {
      "filename": "path/to/file.md",
      "text": "Chunk content...",
      "chunk_number": 0
    }
    ```

  ---

  ## 9. API Endpoints

  ### 9.1 Backend API (FastAPI - Port 8000)

  | Method | Endpoint | Description | Auth Required | Request Body | Response |
  |--------|----------|-------------|---------------|--------------|----------|
  | GET | `/` | Health check | No | - | `{"message": "FastAPI RAG Backend"}` |
  | POST | `/api/chat` | Send chat message | Yes (JWT) | `ChatInput` | `AgentResponse` |
  | GET | `/api/chat/history` | Get chat history | Yes (JWT) | - | `List[ChatHistoryItem]` |

  **ChatInput:**
  ```json
  {
    "user_query": "What is Physical AI?",
    "selected_text": "optional selected text",
    "chat_history": [
      {"role": "user", "content": "Hello"},
      {"role": "assistant", "content": "Hi!"}
    ]
  }
  ```

  **AgentResponse:**
  ```json
  {
    "output": "Assistant response...",
    "chat_id": 123
  }
  ```

  ### 9.2 Auth Server API (Express - Port 3001)

  | Method | Endpoint | Description | Auth Required | Request Body | Response |
  |--------|----------|-------------|---------------|--------------|----------|
  | GET | `/` | Health check | No | - | Server status |
  | POST | `/api/auth/sign-up` | Sign up new user | No | Email, password, name, background | User object |
  | POST | `/api/auth/sign-in` | Sign in | No | Email, password | Session cookie |
  | POST | `/api/auth/sign-out` | Sign out | Yes | - | Success |
  | GET | `/api/auth/get-session` | Get session | Yes (Cookie) | - | Session object |
  | GET | `/api/user/me` | Get current user | Yes (Cookie) | - | User object |
  | POST | `/api/user/update` | Update user profile | Yes (Cookie) | User fields | Updated user |

  **Sign Up Request:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe",
    "educationLevel": "Bachelor's",
    "programmingExperience": "Intermediate"
  }
  ```

  ---

  ## 10. Environment Configuration

  ### 10.1 Backend `.env` (backend/.env)

  ```env
  # Google Gemini API
  GEMINI_API_KEY=your_gemini_api_key_here

  # Qdrant Cloud
  QDRANT_URL=https://your-cluster.qdrant.cloud
  QDRANT_API_KEY=your_qdrant_api_key_here

  # Neon PostgreSQL
  DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require

  # JWT Secret (for custom JWT, if applicable)
  JWT_SECRET_KEY=your_super_secret_jwt_key_here
  ```

  **How to get keys:**
  - **Gemini API Key:** Google AI Studio (https://makersuite.google.com/app/apikey)
  - **Qdrant:** Sign up at https://qdrant.tech/cloud/ (free tier)
  - **Neon PostgreSQL:** Sign up at https://neon.tech/ (free tier)

  ### 10.2 Auth Server `.env` (auth-server/.env)

  ```env
  # Neon PostgreSQL (same as backend or separate)
  DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require

  # Server Port
  PORT=3001
  ```

  ### 10.3 Frontend `.env` (test-docs/.env)

  ```env
  # Backend API URL
  REACT_APP_BACKEND_URL=http://localhost:8000

  # Auth Server URL
  REACT_APP_AUTH_URL=http://localhost:3001
  ```

  **Note:** Docusaurus doesn't use REACT_APP prefix by default. These are hardcoded in components or passed as props.

  ---

  ## 11. Component Specifications

  ### 11.1 ChatBot Component Architecture

  ```
  ChatBot (index.tsx)
  ├── Floating Button (opens chat)
  ├── Text Selection Tooltip (ask about selected text)
  └── Chat Window
      ├── Header
      │   ├── History Button (toggle sidebar)
      │   ├── Title
      │   └── Close Button
      ├── Chat History Sidebar (ChatHistory.tsx)
      │   ├── New Chat Button
      │   ├── History List
      │   └── Close Button
      ├── Messages Container
      │   ├── Welcome Message (if empty)
      │   ├── Message Bubbles (user/assistant)
      │   └── Loading Indicator
      └── Input Form
          ├── Text Input
          └── Send Button
  ```

  ### 11.2 ChatBot State Management

  **Session Storage:**
  - `chatMessages` - Array of messages
  - Persists across page navigation
  - Cleared on "New Chat"

  **Message Format:**
  ```typescript
  interface Message {
      role: 'user' | 'assistant';
      content: string;
      timestamp: Date;
  }
  ```

  ### 11.3 AuthForms Component Structure

  ```
  AuthForms (index.tsx)
  ├── Tab Switcher (Sign In / Sign Up)
  ├── Sign In Form
  │   ├── Email Input
  │   ├── Password Input
  │   └── Submit Button
  └── Sign Up Form
      ├── Name Input
      ├── Email Input
      ├── Password Input
      ├── Software Background Textarea
      ├── Hardware Background Textarea
      ├── Education Level Select
      ├── Programming Experience Select
      ├── Robotics Background Textarea
      └── Submit Button
  ```

  ### 11.4 Styling (CSS Modules)

  **ChatBot.module.css:**
  - Glassmorphism effect
  - Dark/light mode support
  - Floating button animation
  - Message bubble styles
  - Responsive design

  **AuthForms.module.css:**
  - Form layouts
  - Input styles
  - Button styles
  - Tab switcher

  ---

  ## 12. Setup and Deployment

  ### 12.1 Local Development Setup

  #### Step 1: Prerequisites

  - **Node.js:** 20.0.0 or higher
  - **Python:** 3.12 or higher
  - **uv:** Python package manager (`pip install uv`)
  - **PostgreSQL:** Neon account (free tier)
  - **Qdrant:** Qdrant Cloud account (free tier)
  - **Google Gemini:** API key from Google AI Studio

  #### Step 2: Clone Repository

  ```bash
  git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
  cd YOUR_REPO_NAME
  ```

  #### Step 3: Backend Setup

  ```bash
  cd backend

  # Install dependencies
  uv sync

  # Create .env file
  # Copy example from section 10.1 and fill in values

  # Initialize database schema
  psql $DATABASE_URL -f database_schema.sql

  # Ingest documents into Qdrant
  uv run python backend/ingest.py --docs_path ../test-docs/docs

  # Start backend server
  uv run uvicorn src.backend.main:app --reload
  ```

  Backend runs at: `http://localhost:8000`

  #### Step 4: Auth Server Setup

  ```bash
  cd auth-server

  # Install dependencies
  npm install

  # Create .env file
  # Copy example from section 10.2 and fill in values

  # Run database migrations
  npm run dev  # This will auto-create tables via Better Auth
  # OR manually:
  psql $DATABASE_URL -f migrations/001_init.sql
  psql $DATABASE_URL -f migrations/002_add_token_to_session.sql
  psql $DATABASE_URL -f migrations/003_add_learning_preferences.sql

  # Start auth server
  npm run dev
  ```

  Auth server runs at: `http://localhost:3001`

  #### Step 5: Frontend Setup

  ```bash
  cd test-docs

  # Install dependencies
  npm install

  # Start Docusaurus development server
  npm start
  ```

  Frontend runs at: `http://localhost:3000`

  ### 12.2 GitHub Pages Deployment

  #### Step 1: Update Configuration

  Edit `test-docs/docusaurus.config.ts`:

  ```typescript
  url: 'https://YOUR_USERNAME.github.io',
  baseUrl: '/YOUR_REPO_NAME/',
  organizationName: 'YOUR_USERNAME',
  projectName: 'YOUR_REPO_NAME',
  ```

  #### Step 2: GitHub Actions Workflow

  File: `.github/workflows/deploy.yml`

  ```yaml
  name: Deploy to GitHub Pages

  on:
    push:
      branches:
        - main

  permissions:
    contents: read
    pages: write
    id-token: write

  jobs:
    build:
      name: Build Docusaurus
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: 20
            cache: npm
            cache-dependency-path: test-docs/package-lock.json

        - name: Install dependencies
          run: npm ci
          working-directory: test-docs

        - name: Build website
          run: npm run build
          working-directory: test-docs

        - name: Upload Build Artifact
          uses: actions/upload-pages-artifact@v3
          with:
            path: test-docs/build

    deploy:
      name: Deploy to GitHub Pages
      needs: build
      runs-on: ubuntu-latest
      permissions:
        pages: write
        id-token: write
      environment:
        name: github-pages
        url: ${{ steps.deployment.outputs.page_url }}
      steps:
        - name: Deploy to GitHub Pages
          id: deployment
          uses: actions/deploy-pages@v4
  ```

  #### Step 3: Enable GitHub Pages

  1. Go to repository Settings
  2. Navigate to "Pages"
  3. Under "Source", select "GitHub Actions"

  #### Step 4: Push to GitHub

  ```bash
  git add .
  git commit -m "Initial commit"
  git push origin main
  ```

  Deployment URL: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

  ### 12.3 Production Environment Variables

  **Backend (deployed separately):**
  - Deploy to services like Railway, Render, or Fly.io
  - Set environment variables in platform dashboard
  - Update `CORS` origins to include production frontend URL

  **Auth Server (deployed separately):**
  - Deploy to same or different platform
  - Update `trustedOrigins` in `auth.ts` to include production URLs

  **Frontend:**
  - Update `apiUrl` prop in ChatBot component to production backend URL
  - Update auth client configuration to production auth server URL

  ---

  ## 13. Features and Functionality

  ### 13.1 RAG Chatbot

  **How it works:**
  1. User types a question
  2. Frontend sends query to backend `/api/chat`
  3. Backend generates embedding via Gemini
  4. Backend searches Qdrant for top 5 relevant chunks (score > 0.7)
  5. Backend builds context from search results
  6. Backend retrieves user background from session
  7. Backend constructs personalized prompt
  8. Gemini agent generates response with guardrails
  9. Backend saves chat to PostgreSQL
  10. Frontend displays response

  **Guardrails:**
  - **Content Safety:** Blocks politics, sexual content, personal data requests
  - **Topic Relevance:** Ensures queries are book-related or general chat
  - **Dynamic Instructions:** Adapts explanations to user's background

  **Context Window:**
  - Top 5 chunks from Qdrant
  - Each chunk ~1000 characters
  - Total context: ~5000 characters

  ### 13.2 Text Selection Query

  **How it works:**
  1. User selects text on page
  2. Tooltip appears: "Ask AI about this"
  3. User clicks tooltip
  4. Chatbot opens with pre-filled message: "Can you explain this? '[selected text]'"
  5. Backend receives `selected_text` in request body
  6. Agent uses selected text as additional context

  ### 13.3 User Authentication

  **Sign Up Flow:**
  1. User fills form with email, password, name, background
  2. Frontend sends POST to `/api/auth/sign-up`
  3. Better Auth creates user in PostgreSQL
  4. Better Auth sets session cookie
  5. User redirected to profile or home

  **Sign In Flow:**
  1. User enters email and password
  2. Frontend sends POST to `/api/auth/sign-in`
  3. Better Auth validates credentials
  4. Better Auth sets session cookie
  5. User redirected to profile or home

  **Session Management:**
  - Session cookie: `better-auth.session_token`
  - Expires after inactivity
  - Automatically sent with requests (credentials: 'include')

  ### 13.4 Personalization

  **User Background Fields:**
  - Software Background (free text)
  - Hardware Background (free text)
  - Education Level (dropdown)
  - Programming Experience (dropdown)
  - Robotics Background (free text)

  **How personalization works:**
  1. User fills background during sign-up
  2. Backend retrieves user from session
  3. Backend reads user's background fields
  4. Backend builds dynamic instructions:
     - "The user has [programming experience] level in programming"
     - "The user's education is [education level]"
     - "Adapt your explanations accordingly"
  5. Gemini agent tailors responses

  **Example:**
  - Beginner user: Simple explanations, avoid jargon
  - Expert user: Technical depth, assume knowledge

  ### 13.5 Chat History

  **Saving:**
  - After each chat response, backend calls `save_chat_message(user_id, message, response)`
  - Stored in `chat_history` table with timestamp

  **Retrieving:**
  - Frontend calls `/api/chat/history`
  - Backend queries `chat_history` for user_id
  - Returns list of {id, message, response, created_at}

  **Loading:**
  - User clicks on history item
  - Frontend loads message/response into chat window
  - Can continue conversation from that point

  ### 13.6 Responsive Design

  **Mobile:**
  - Chat button fixed bottom-right
  - Chat window full screen on mobile
  - Sidebar overlays main chat

  **Desktop:**
  - Chat window fixed size (400x600px typical)
  - Sidebar slides in from left
  - Text selection tooltip near cursor

  ### 13.7 Dark Mode

  - Respects system preference (`respectPrefersColorScheme: true`)
  - CSS variables for theme colors
  - Automatic switching

  ---

  ## 14. Testing and Verification

  ### 14.1 Backend Testing

  **Test RAG Query:**
  ```bash
  curl -X POST http://localhost:8000/api/chat \
    -H "Content-Type: application/json" \
    -d '{
      "user_query": "What is Physical AI?",
      "chat_history": []
    }'
  ```

  **Test with Authentication:**
  ```bash
  curl -X POST http://localhost:8000/api/chat \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT_TOKEN" \
    -d '{
      "user_query": "Explain ROS2",
      "chat_history": []
    }'
  ```

  ### 14.2 Auth Server Testing

  **Sign Up:**
  ```bash
  curl -X POST http://localhost:3001/api/auth/sign-up \
    -H "Content-Type: application/json" \
    -d '{
      "email": "test@example.com",
      "password": "password123",
      "name": "Test User",
      "educationLevel": "Bachelor's",
      "programmingExperience": "Intermediate"
    }'
  ```

  **Sign In:**
  ```bash
  curl -X POST http://localhost:3001/api/auth/sign-in \
    -H "Content-Type: application/json" \
    -d '{
      "email": "test@example.com",
      "password": "password123"
    }' \
    -c cookies.txt
  ```

  **Get Session:**
  ```bash
  curl http://localhost:3001/api/auth/get-session \
    -b cookies.txt
  ```

  ### 14.3 Frontend Testing

  1. **Open browser:** `http://localhost:3000`
  2. **Test chat:** Click floating button, send message
  3. **Test text selection:** Select text, click tooltip
  4. **Test auth:** Go to `/auth`, sign up/sign in
  5. **Test profile:** Go to `/profile`, view/edit info
  6. **Test history:** Click history button in chat

  ---

  ## 15. Common Issues and Troubleshooting

  ### Issue: Backend can't connect to Qdrant

  **Solution:**
  - Verify `QDRANT_URL` and `QDRANT_API_KEY` in `.env`
  - Check Qdrant dashboard for cluster status
  - Ensure collection `book_content` exists (run ingest script)

  ### Issue: Auth server fails to start

  **Solution:**
  - Check `DATABASE_URL` is correct
  - Run migrations: `psql $DATABASE_URL -f migrations/001_init.sql`
  - Verify PostgreSQL is accessible (try `psql $DATABASE_URL`)

  ### Issue: Frontend can't reach backend

  **Solution:**
  - Verify backend is running at `http://localhost:8000`
  - Check CORS settings in `main.py`
  - Update `apiUrl` prop in ChatBot component if different

  ### Issue: JWT validation fails

  **Solution:**
  - Ensure `JWT_SECRET_KEY` matches between auth server and backend
  - Check token expiration
  - Verify Authorization header format: `Bearer <token>`

  ### Issue: Chat responses are generic

  **Solution:**
  - Ensure user is signed in (background fields populated)
  - Check backend logs for user background retrieval
  - Verify dynamic instructions function is called

  ---

  ## 16. Future Enhancements

  ### Planned Features
  - [ ] Multi-language translation
  - [ ] Voice input/output
  - [ ] Image upload and analysis
  - [ ] Multi-document RAG (beyond just book content)
  - [ ] Admin dashboard for analytics
  - [ ] Real-time collaboration (multiple users in same chat)
  - [ ] Code execution sandbox for robotics examples
  - [ ] Integration with GitHub for code snippets

  ### Performance Optimizations
  - [ ] Caching frequent queries
  - [ ] Batch embedding generation
  - [ ] Lazy loading for chat history
  - [ ] WebSocket for real-time chat updates
  - [ ] CDN for static assets

  ### SEO and Analytics
  - [ ] Google Analytics integration
  - [ ] Sitemap generation
  - [ ] Schema.org markup
  - [ ] Open Graph tags
  - [ ] Social media preview cards

  ---

  ## 17. Credits and References

  ### Built With
  - **Docusaurus** - https://docusaurus.io/
  - **FastAPI** - https://fastapi.tiangolo.com/
  - **Better Auth** - https://better-auth.com/
  - **Google Gemini** - https://ai.google.dev/
  - **Qdrant** - https://qdrant.tech/
  - **Neon** - https://neon.tech/

  ### Developed By
  - **Author:** Built with Claude Code and Spec-Kit Plus
  - **Organization:** Panaversity AI Program
  - **License:** MIT

  ### Documentation
  - Main README: `readme.md`
  - Better Auth Setup: `BETTER_AUTH_SETUP.md`
  - Intelligence Docs: `intelligence_documentation.md`
  - Final Summary: `final.md`

  ---

  ## 18. Contact and Support

  **Need help?**
  - Open an issue on GitHub
  - Check conversation history for troubleshooting tips
  - Review `intelligence_documentation.md` for agent patterns

  **Contributing:**
  1. Fork the repository
  2. Create a feature branch
  3. Commit changes
  4. Open Pull Request

  ---

  **End of Specifications Document**

  *This document contains all information needed to recreate the entire project from scratch. Every component, configuration, API endpoint, database schema, and feature is documented in detail.*
response_text: |
  The feature specification has been successfully created and validated.

  *   **Branch Name:** `1-docusaurus-chatbot-rag`
  *   **Spec File Path:** `specs/1-docusaurus-chatbot-rag/spec.md`
  *   **Checklist File Path:** `specs/1-docusaurus-chatbot-rag/checklists/requirements.md`

  All items in the specification quality checklist have passed. The specification is ready for the next phase.
