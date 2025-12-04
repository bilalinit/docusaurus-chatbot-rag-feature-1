# Tasks: Docusaurus RAG Chatbot

**Input**: Design documents from `specs/1-docusaurus-chatbot-rag/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `frontend/src/`, `auth-server/src/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create multi-service project structure: `backend/`, `auth-server/`, `frontend/` (using `test-docs` path for files, but conceptually `frontend`)
- [ ] T002 Initialize Python backend with FastAPI: `backend/pyproject.toml`
- [ ] T003 Initialize Node.js auth server with Express and TypeScript: `auth-server/package.json`, `auth-server/tsconfig.json`
- [ ] T004 Initialize Docusaurus frontend: `frontend/package.json`, `frontend/docusaurus.config.ts`
- [ ] T005 [P] Configure backend linting (e.g., Black, Flake8)
- [ ] T006 [P] Configure auth server linting (e.g., ESLint, Prettier)
- [ ] T007 [P] Configure frontend linting (e.g., ESLint, Prettier)
- [ ] T008 [P] Setup git repository and initial commit

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T009 [P] Configure Backend `.env` variables (`GEMINI_API_KEY`, `QDRANT_URL`, `QDRANT_API_KEY`, `DATABASE_URL`, `JWT_SECRET_KEY`)
- [ ] T010 [P] Configure Auth Server `.env` variables (`DATABASE_URL`, `PORT`)
- [ ] T011 [P] Configure Frontend `.env` variables (`REACT_APP_BACKEND_URL`, `REACT_APP_AUTH_URL`)
- [ ] T012 Implement Auth Server database migrations (`auth-server/migrations/001_init.sql`, `002_add_token_to_session.sql`, `003_add_learning_preferences.sql`)
- [ ] T013 Implement Auth Server `src/auth.ts` for Better Auth configuration
- [ ] T014 Implement Auth Server `src/server.ts` for Express endpoints and Better Auth integration
- [ ] T015 Implement Backend database schema for chat history (`backend/database_schema.sql`)
- [ ] T016 Implement Backend `backend/database.py` for PostgreSQL connection, Qdrant client, Gemini embedding client initialization
- [ ] T017 Implement Backend `backend/ingest.py` for document ingestion into Qdrant
- [ ] T018 Implement Backend `backend/src/backend/main.py` for FastAPI app structure, CORS, and initial health check endpoint
- [ ] T019 Implement Backend authentication dependency `get_current_user` in `backend/src/backend/main.py`
- [ ] T020 Configure Backend guardrail agents (content safety, topic relevance) in `backend/src/backend/main.py`
- [ ] T021 Configure Backend dynamic instructions (personalization) mechanism in `backend/src/backend/main.py`
- [ ] T022 Setup error handling and basic logging for Backend and Auth Server (FR-018)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 4 - User Authentication and Profile Management (Priority: P1) 🎯 MVP

**Goal**: Enable users to sign up, sign in, and manage their profile including background preferences.

**Independent Test**: Go through sign-up, login, profile update, and logout flows.

### Implementation for User Story 4

- [ ] T023 [US4] Create Frontend `frontend/src/pages/auth.tsx` for authentication page
- [ ] T024 [US4] Implement Frontend `frontend/src/components/AuthForms/index.tsx` for sign-in/sign-up forms
- [ ] T025 [US4] Implement Frontend `frontend/src/components/AuthForms/AuthForms.module.css` and `auth.module.css` for styling
- [ ] T026 [US4] Implement Frontend `frontend/src/pages/profile.tsx` for user profile page
- [ ] T027 [US4] Implement Frontend `frontend/src/pages/profile.module.css` for profile page styling
- [ ] T028 [US4] Integrate Better Auth client-side logic in Frontend for sign-up, sign-in, session management, and profile updates.
- [ ] T029 [US4] Implement API endpoint in Auth Server (`auth-server/src/server.ts`) to fetch current user profile (`/api/user/me`).
- [ ] T030 [US4] Implement API endpoint in Auth Server (`auth-server/src/server.ts`) to update user profile (`/api/user/update`).
- [ ] T031 [US4] Implement Frontend redirection logic after successful login/signup and on logout.

**Checkpoint**: User Story 4 (Authentication & Profile) functional and testable.

---

## Phase 4: User Story 1 - Ask Chatbot a Question (Priority: P1) 🎯 MVP

**Goal**: Enable users to ask questions and receive answers from the RAG chatbot.

**Independent Test**: Type a question in the chatbot and verify a relevant response.

### Implementation for User Story 1

- [ ] T032 [US1] Create Frontend `frontend/src/components/ChatBot/index.tsx` for the main chatbot UI (floating button, chat window, message input).
- [ ] T033 [US1] Implement Frontend `frontend/src/components/ChatBot/ChatBot.module.css` for chatbot styling (glassmorphism, dark mode).
- [ ] T034 [US1] Implement Backend `/api/chat` endpoint in `backend/src/backend/main.py` for processing chat queries, generating embeddings, and performing Qdrant search.
- [ ] T035 [US1] Integrate Gemini LLM to generate responses based on RAG context in Backend `/api/chat` endpoint.
- [ ] T036 [US1] Implement Frontend API integration to send user queries to Backend `/api/chat`.
- [ ] T037 [US1] Implement Frontend display of chatbot responses and loading indicators (FR-017).

**Checkpoint**: User Story 1 (Ask Chatbot) functional and testable.

---

## Phase 5: User Story 2 - Personalized Chatbot Responses (Priority: P1)

**Goal**: Chatbot provides personalized explanations based on user profile.

**Independent Test**: Sign in with different user profiles (e.g., beginner vs. expert) and compare chatbot explanation styles for the same question.

### Implementation for User Story 2

- [ ] T038 [US2] Modify Backend `/api/chat` endpoint in `backend/src/backend/main.py` to retrieve authenticated user's background from session.
- [ ] T039 [US2] Integrate user background into dynamic instruction generation for Gemini prompt in Backend `/api/chat` endpoint.

**Checkpoint**: User Story 2 (Personalized Responses) functional and testable.

---

## Phase 6: User Story 3 - Text Selection Query (Priority: P2)

**Goal**: Allow users to select text on a page and query the chatbot about it.

**Independent Test**: Select text on a page, activate chatbot from tooltip, verify pre-filled query and relevant response.

### Implementation for User Story 3

- [ ] T040 [US3] Implement Frontend JavaScript to detect text selection on documentation pages.
- [ ] T041 [US3] Implement Frontend tooltip UI element to "Ask AI about this" on text selection.
- [ ] T042 [US3] Modify Frontend chatbot component to accept `selected_text` as an initial query context.
- [ ] T043 [US3] Modify Backend `/api/chat` endpoint to handle `selected_text` as additional context for RAG.

**Checkpoint**: User Story 3 (Text Selection Query) functional and testable.

---

## Phase 7: User Story 5 - Chat History Management (Priority: P2)

**Goal**: Authenticated users can view and manage their chat history.

**Independent Test**: Initiate multiple chats, view history, load past chats, delete chats.

### Implementation for User Story 5

- [ ] T044 [US5] Implement Backend endpoint `/api/chat/history` in `backend/src/backend/main.py` to fetch chat history for authenticated user.
- [ ] T045 [US5] Implement Backend logic in `/api/chat` endpoint to save chat messages and responses to PostgreSQL (`backend/database.py`).
- [ ] T046 [US5] Create Frontend `frontend/src/components/ChatBot/ChatHistory.tsx` for the chat history sidebar UI.
- [ ] T047 [US5] Integrate Frontend `ChatHistory.tsx` with main chatbot component (`frontend/src/components/ChatBot/index.tsx`).
- [ ] T048 [US5] Implement Frontend API integration to fetch and display chat history.
- [ ] T049 [US5] Implement Frontend functionality to load a past chat conversation into the main chatbot window.
- [ ] T050 [US5] Implement Frontend functionality to start a new chat.
- [ ] T051 [US5] Implement UI messages for empty chat history state (FR-017).

**Checkpoint**: User Story 5 (Chat History Management) functional and testable.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T052 [P] Implement responsive design adjustments for frontend UI elements (FR-012).
- [ ] T053 [P] Implement dark mode support for frontend UI (FR-011).
- [ ] T054 [P] Update Docusaurus configuration (`frontend/docusaurus.config.ts`) for proper URL and GitHub Pages deployment.
- [ ] T055 [P] Create GitHub Actions workflow for automated deployment (`.github/workflows/deploy.yml`) (FR-013).
- [ ] T056 [P] Conduct security audit of authentication and data handling (FR-014, SC-007).
- [ ] T057 [P] Implement basic infrastructure metrics logging and exposure (FR-018).
- [ ] T058 Code cleanup and refactoring across all services.
- [ ] T059 Final End-to-End testing of all user stories and success criteria.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion.
  - User Story 4 (Authentication) is a dependency for User Story 2 (Personalization) and User Story 5 (Chat History).
  - User Story 1 (Ask Chatbot) is a dependency for User Story 2 (Personalization), User Story 3 (Text Selection), and User Story 5 (Chat History).
  - User Stories can then proceed in parallel where dependencies allow, or sequentially in priority order.
- **Polish (Phase 8)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **User Story 4 (P1 - Authentication)**: Can start after Foundational.
- **User Story 1 (P1 - Ask Chatbot)**: Can start after Foundational.
- **User Story 2 (P1 - Personalized Responses)**: Depends on User Story 4 and User Story 1.
- **User Story 3 (P2 - Text Selection Query)**: Depends on User Story 1.
- **User Story 5 (P2 - Chat History)**: Depends on User Story 4 and User Story 1.

### Within Each User Story

- Frontend UI/components tasks (e.g., T023-T027 for US4) can run in parallel with Backend/Auth Server API tasks (e.g., T029-T030 for US4).
- Models before services.
- Services before endpoints.
- Core implementation before integration.

### Parallel Opportunities

- Many tasks marked [P] can run in parallel within and across phases (where dependencies are met).
- Frontend and Backend/Auth Server development can proceed largely in parallel after the Foundational phase.

---

## Implementation Strategy

### MVP First (User Story 4 and User Story 1)

1.  Complete Phase 1: Setup
2.  Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3.  Complete Phase 3: User Story 4 (Authentication)
4.  Complete Phase 4: User Story 1 (Basic Chatbot)
5.  **STOP and VALIDATE**: Test User Stories 4 and 1 independently.
6.  Deploy/demo if ready

### Incremental Delivery

1.  Complete Setup + Foundational → Foundation ready
2.  Add User Story 4 → Test independently → Deploy/Demo
3.  Add User Story 1 → Test independently → Deploy/Demo (MVP!)
4.  Add User Story 2 → Test independently → Deploy/Demo
5.  Add User Story 3 → Test independently → Deploy/Demo
6.  Add User Story 5 → Test independently → Deploy/Demo
7.  Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1.  Team completes Setup + Foundational together
2.  Once Foundational is done:
    *   Developer A: User Story 4 (Authentication)
    *   Developer B: User Story 1 (Basic Chatbot)
3.  Once US4 and US1 are done:
    *   Developer A: User Story 2 (Personalization)
    *   Developer B: User Story 3 (Text Selection)
    *   Developer C: User Story 5 (Chat History)
4.  Stories complete and integrate independently

---

## Notes

-   [P] tasks = different files, no dependencies
-   [Story] label maps task to specific user story for traceability
-   Each user story should be independently completable and testable
-   Verify tests fail before implementing
-   Commit after each task or logical group
-   Stop at any checkpoint to validate story independently
-   Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
