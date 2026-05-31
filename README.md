# VectorShift — Frontend Technical Assessment

A drag-and-drop AI pipeline builder built with React, React Flow, and FastAPI. Compose nodes visually, connect them into a pipeline, and validate the graph structure in one click.

**Live →** [vectorshift-assignment.vercel.app](https://vectorshift-assignment.vercel.app)

---

## Overview

![Pipeline Studio](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react) ![FastAPI](https://img.shields.io/badge/FastAPI-0.136-009688?style=flat&logo=fastapi) ![TailwindCSS](https://img.shields.io/badge/Tailwind-4.x-38BDF8?style=flat&logo=tailwindcss)

The app is split into two parts:

| Layer | Tech | Responsibility |
|---|---|---|
| Frontend | React 19 + Vite + Tailwind 4 | Canvas UI, node drag-and-drop, state management |
| Backend | Python + FastAPI | Pipeline parsing, DAG validation |

---

## Features

### Part 1 — Node Abstraction
All nodes are built on a shared `BaseNode` component that handles the card shell, handles (connection dots), header, and content slot. Creating a new node type takes ~20 lines.

**9 nodes available:**

| Node | Description |
|---|---|
| **Input** | Entry point — passes a named value into the pipeline |
| **Output** | Exit point — receives and labels the final result |
| **LLM** | AI language model processor (system + prompt + response) |
| **Text** | Free-form text with `{{variable}}` syntax for dynamic input handles |
| **API Call** | HTTP request with URL, method, and auth type |
| **JSON Parser** | Extracts a value from JSON using a dot-notation path |
| **Rate Limiter** | Throttles throughput — configurable requests per second/minute/hour |
| **Knowledge** | RAG retrieval node — upload PDFs/DOCs and query with semantic, keyword, or hybrid search |
| **Media** | Media asset input — image, video, audio, or document |

### Part 2 — Styling
Custom design system built entirely in Tailwind with five brand tokens:

```
#6D6EEE  — accent (node borders, handles, buttons)
#F6F8F7  — panel (node cards, toolbars)
#F9F5ED  — cream (page background)
#594725  — brown (labels, secondary text)
#0F131A  — ink (headings, body text)
```

Typography: **Newsreader** (titles and node headers) + **Helvetica** (UI text).

### Part 3 — Text Node Logic
The Text node dynamically resizes as you type:
- **Width** grows with the longest line of text
- **Height** grows with line count and number of variables
- Writing `{{variableName}}` anywhere in the text creates a new labelled input handle on the left side in real time

### Part 4 — Backend Integration
Clicking **Run Pipeline** (or pressing `⌘ + Enter`):
1. Sends all nodes and edges as JSON to `POST /pipelines/parse`
2. The backend counts nodes/edges and checks whether the graph is a **DAG** (Directed Acyclic Graph) using DFS cycle detection
3. Results are displayed in a modal showing node count, edge count, and DAG status

---

## Project Structure

```
vectorshift/
├── frontend/
│   ├── src/
│   │   ├── nodes/             # One file per node type
│   │   │   ├── inputNode.jsx
│   │   │   ├── outputNode.jsx
│   │   │   ├── llmNode.jsx
│   │   │   ├── textNode.jsx
│   │   │   ├── apiCallNode.jsx
│   │   │   ├── jsonParserNode.jsx
│   │   │   ├── rateLimiterNode.jsx
│   │   │   ├── knowledgeNode.jsx
│   │   │   └── mediaNode.jsx
│   │   ├── components/
│   │   │   ├── BaseNode.jsx   # Shared node abstraction
│   │   │   ├── NodeInput.jsx
│   │   │   ├── NodeSelect.jsx # Custom portal-based dropdown
│   │   │   └── FormField.jsx
│   │   ├── App.jsx
│   │   ├── ui.jsx             # React Flow canvas
│   │   ├── toolbar.jsx        # Node palette
│   │   ├── draggableNode.jsx  # Draggable chip
│   │   ├── submit.jsx         # Run button + result modal
│   │   └── store.js           # Zustand state
│   └── .env.example
└── backend/
    ├── main.py                # FastAPI app + DAG logic
    └── requirements.txt
```

---

## Running Locally

**Frontend**
```bash
cd frontend
npm install
npm run dev
```

**Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Frontend runs on `http://localhost:5173`, backend on `http://localhost:8000`.

---

## Environment Variables

Create `frontend/.env` (see `.env.example`):

```env
VITE_API_URL=https://your-backend.onrender.com
```

Omit this in local development — it defaults to `http://localhost:8000`.

---

## API

### `POST /pipelines/parse`

**Request**
```json
{
  "nodes": [{ "id": "llm-1", "type": "llm", ... }],
  "edges": [{ "source": "customInput-1", "target": "llm-1" }]
}
```

**Response**
```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

---

## Deployment

| Service | Platform |
|---|---|
| Frontend | [Vercel](https://vercel.com) — root dir: `frontend` |
| Backend | [Render](https://render.com) — root dir: `backend`, start: `uvicorn main:app --host 0.0.0.0 --port $PORT` |
