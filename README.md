# AI Knowledge Base Chatbot

A production-ready customer support chatbot that answers queries using company documentation via **OpenAI embeddings** and **cosine-similarity vector search**. Built with **React** (Vite) on the frontend and **Express** on the backend.

---

## Features

| Feature | Details |
|---|---|
| Semantic Search | OpenAI `text-embedding-3-small` embeddings + cosine similarity |
| LLM Responses | `gpt-4o-mini` answers grounded in retrieved documents |
| Confidence Scoring | Every response includes a retrieval confidence score |
| Auto-Escalation | Low-confidence queries (< 35% match) escalate to human agents |
| Source Attribution | Collapsible source list shows which docs informed each answer |
| Session Management | Conversation history per session (in-memory) |
| Suggested Questions | Starter chips help users discover common queries |
| Rate Limiting | 100 requests / 15 min per IP via `express-rate-limit` |
| Security Headers | Helmet.js, CORS with allowlist |

---

## Project Structure

```
AI-Knowledge-Base-Chatbot/
├── backend/                     # Express API
│   └── src/
│       ├── server.js            # Entry point
│       ├── routes/
│       │   ├── chat.js          # POST /api/chat, GET/DELETE history
│       │   └── documents.js     # GET/POST /api/documents
│       ├── services/
│       │   ├── embeddingService.js   # OpenAI embeddings + cosine similarity
│       │   ├── vectorStore.js        # In-memory vector store
│       │   └── llmService.js         # GPT response generation + escalation
│       ├── middleware/
│       │   └── errorHandler.js
│       └── data/
│           └── documents.js     # 10 sample company documents
│
├── frontend/                    # React + Vite app
│   └── src/
│       ├── App.jsx
│       ├── components/
│       │   ├── ChatInterface.jsx      # Main chat UI
│       │   ├── MessageBubble.jsx      # User/assistant messages + sources
│       │   ├── EscalationBanner.jsx   # Human handoff alert
│       │   ├── TypingIndicator.jsx    # Animated dots
│       │   └── SuggestedQuestions.jsx # Quick-start chips
│       ├── hooks/
│       │   └── useChat.js        # Chat state, session management
│       ├── services/
│       │   └── api.js            # Backend API client
│       └── styles/
│           └── index.css
│
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** v18 or later
- **npm** v9 or later
- An **OpenAI API key** — get one at [platform.openai.com](https://platform.openai.com)

---

## How to Run

### 1. Clone / Download

```bash
# If using git
git clone <your-repo-url>
cd "AI Knowledge Base Chatbot"
```

### 2. Configure the Backend

```bash
cd backend

# Copy the example env file
cp .env.example .env
```

Open `backend/.env` and fill in your OpenAI API key:

```env
OPENAI_API_KEY=sk-...your-key-here...
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
OPENAI_CHAT_MODEL=gpt-4o-mini

PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

CONFIDENCE_THRESHOLD=0.35
TOP_K_RESULTS=5
```

### 3. Install Backend Dependencies & Start

```bash
# Still inside /backend
npm install
npm run dev        # Development (auto-restart on file changes)
# or
npm start          # Production
```

You should see:

```
✅ Vector store initialized  (embeds 10 documents on first start)
🚀 Server running on http://localhost:5000
```

> **Note:** The first startup embeds all 10 knowledge base documents via the OpenAI API. This takes ~5 seconds and uses a small number of tokens.

### 4. Install Frontend Dependencies & Start

Open a **new terminal tab/window**:

```bash
cd "AI Knowledge Base Chatbot/frontend"
npm install
npm run dev
```

You should see:

```
VITE v5.x.x  ready in ...ms
➜  Local:   http://localhost:5173/
```

### 5. Open the App

Navigate to **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## API Reference

### `POST /api/chat`

Send a user message and receive an AI-generated answer.

**Request body:**
```json
{
  "message": "What is your return policy?",
  "sessionId": "optional-uuid-for-conversation-continuity"
}
```

**Response:**
```json
{
  "sessionId": "abc-123",
  "messageId": "msg-456",
  "answer": "Our return policy allows you to return products within 30 days...",
  "confidence": 0.82,
  "escalated": false,
  "sources": [
    { "title": "Return & Refund Policy", "category": "Policies", "score": 0.82 }
  ],
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

**Escalation response** (confidence < threshold):
```json
{
  "answer": "I don't have enough information... connecting you with a human agent.",
  "confidence": 0.18,
  "escalated": true,
  "sources": []
}
```

---

### `GET /api/chat/history/:sessionId`

Retrieve conversation history for a session.

---

### `DELETE /api/chat/history/:sessionId`

Clear a session's conversation history.

---

### `GET /api/documents`

List all documents in the knowledge base.

**Response:**
```json
{
  "count": 10,
  "documents": [
    { "id": "uuid", "title": "Return & Refund Policy", "category": "Policies" }
  ]
}
```

---

### `POST /api/documents`

Add a new document to the knowledge base (auto-embedded on upload).

**Request body:**
```json
{
  "title": "New Policy Document",
  "content": "Full document text goes here...",
  "category": "Policies"
}
```

---

### `GET /api/health`

Health check endpoint.

---

## How It Works

```
User question
     │
     ▼
[1] Generate query embedding (OpenAI text-embedding-3-small)
     │
     ▼
[2] Cosine similarity search against all document embeddings
     │
     ▼
[3] Retrieve top-K most relevant document chunks
     │
     ├──── confidence < 0.35? ──► Escalate to human agent
     │
     ▼
[4] Build prompt: system instructions + retrieved context + user question
     │
     ▼
[5] GPT-4o-mini generates a grounded answer
     │
     ▼
[6] Return answer + confidence score + source citations
```

### Confidence Scoring

Confidence is the cosine similarity score of the top retrieved document:

| Score | Meaning | Action |
|---|---|---|
| ≥ 0.70 | High match | Green badge, direct answer |
| 0.35–0.69 | Moderate match | Yellow badge, answer with disclaimer |
| < 0.35 | Low match | Red badge, escalate to human |

The threshold is configurable via `CONFIDENCE_THRESHOLD` in `.env`.

---

## Knowledge Base Documents

The chatbot comes pre-loaded with 10 sample company documents:

1. Return & Refund Policy
2. Shipping & Delivery Information
3. Account Management & Password Reset
4. Product Warranty Information
5. Payment Methods & Billing
6. Technical Support & Troubleshooting
7. Subscription Plans & Pricing
8. Data Privacy & Security
9. Cancellation Policy
10. Integrations & API Access

### Adding Your Own Documents

**Via API** (runtime, auto-embedded):
```bash
curl -X POST http://localhost:5000/api/documents \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Custom Policy",
    "content": "Full text of the policy...",
    "category": "Policies"
  }'
```

**Via code** (persistent, embedded on startup):
Edit `backend/src/data/documents.js` and add entries to the `sampleDocuments` array.

---

## Scaling to Production

| Component | Current (Dev) | Production Recommendation |
|---|---|---|
| Vector Store | In-memory JS array | [Pinecone](https://pinecone.io), [Weaviate](https://weaviate.io), or [pgvector](https://github.com/pgvector/pgvector) |
| Session Storage | In-memory Map | Redis or PostgreSQL |
| Embeddings | Re-generated on startup | Pre-compute & persist to DB |
| Auth | None | JWT / OAuth 2.0 |
| Deployment | localhost | Docker + Cloud Run / ECS / Vercel |

---

## Environment Variables Reference

| Variable | Default | Description |
|---|---|---|
| `OPENAI_API_KEY` | *(required)* | Your OpenAI API key |
| `OPENAI_EMBEDDING_MODEL` | `text-embedding-3-small` | Embedding model |
| `OPENAI_CHAT_MODEL` | `gpt-4o-mini` | Chat completion model |
| `PORT` | `5000` | Backend server port |
| `NODE_ENV` | `development` | Environment flag |
| `FRONTEND_URL` | `http://localhost:5173` | Allowed CORS origin |
| `CONFIDENCE_THRESHOLD` | `0.35` | Minimum similarity to answer (0.0–1.0) |
| `TOP_K_RESULTS` | `5` | Number of documents retrieved per query |

---

## Tech Stack

**Backend**
- [Express.js](https://expressjs.com/) — HTTP server
- [OpenAI Node SDK](https://github.com/openai/openai-node) — Embeddings + chat completions
- [Helmet](https://helmetjs.github.io/) — Security headers
- [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit) — Rate limiting
- [Morgan](https://github.com/expressjs/morgan) — HTTP logging

**Frontend**
- [React 18](https://react.dev/) — UI
- [Vite](https://vitejs.dev/) — Build tool + dev server
- Custom CSS — No UI framework dependency

---

## License

MIT
