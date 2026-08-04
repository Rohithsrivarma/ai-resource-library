# AI Resource Library (MERN Stack)

A full-stack CRUD app to save, tag, and organize AI tools, tutorials, papers, and datasets.
Built with MongoDB, Express, React, and Node.js — created for the FinZebra internship, and
doubles as a portfolio piece for interviews (Lilly application included).

## What it demonstrates
- **MongoDB + Mongoose**: schema design, validation, timestamps
- **Express**: REST API with full CRUD, query filtering, error handling
- **React**: components, hooks (`useState`, `useEffect`, `useCallback`), controlled forms, debounced search
- **Node.js**: server setup, environment variables, middleware (cors, JSON parsing)

## Project structure
```
ai-resource-library/
├── backend/          Express + MongoDB REST API
│   ├── config/db.js       MongoDB connection
│   ├── models/Resource.js Mongoose schema
│   ├── routes/resources.js CRUD routes
│   └── server.js           App entry point
└── frontend/         React app (Vite)
    └── src/
        ├── api.js              fetch wrappers for the backend
        ├── App.jsx             top-level state + layout
        └── components/         ResourceForm, ResourceList, ResourceCard
```

## Setup

### 1. MongoDB Atlas (free tier)
1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user (username/password)
3. Under Network Access, allow your current IP (or `0.0.0.0/0` for testing)
4. Copy your connection string (Atlas → Connect → Drivers)

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env
# edit .env and paste your MongoDB connection string into MONGO_URI
npm run dev
```
Server runs at `http://localhost:5000`. Confirm it's alive at `http://localhost:5000/api/health`.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:5173`. The Vite dev server proxies `/api` calls to the backend
(see `vite.config.js`), so no CORS config is needed locally.

## API Reference

| Method | Endpoint              | Description                              |
|--------|------------------------|-------------------------------------------|
| GET    | /api/resources          | List all resources (`?category=`, `?search=`) |
| GET    | /api/resources/:id      | Get one resource                          |
| POST   | /api/resources          | Create a resource                         |
| PUT    | /api/resources/:id      | Update a resource                         |
| DELETE | /api/resources/:id      | Delete a resource                         |

Example resource JSON:
```json
{
  "title": "LangChain Documentation",
  "url": "https://python.langchain.com",
  "category": "Tutorial",
  "tags": ["llm", "rag", "agents"],
  "difficulty": "Intermediate",
  "notes": "Great for building agent pipelines"
}
```

## Ideas to extend (good next portfolio steps)
- Add authentication (JWT) so each team member has their own saved list — ties directly into
  Phase 7 of the interview-prep PDF.
- Deploy backend to Render/Railway and frontend to Vercel/Netlify.
- Add pagination once the resource list grows past ~50 items.
- Add a "bulk import" endpoint to seed resources from a CSV of AI tools.

## Notes for the FinZebra internship use case
This structure maps directly onto FinZebra's content workflow: tag AI tools/tutorials as you
find them, filter by category or difficulty when planning Instagram content, and use the
`notes` field to jot down the angle for a post before writing it.
