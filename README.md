# CivicVerse

A civic-tech platform scaffold with a React + Vite frontend and a Python FastAPI backend.

## Project structure

```
Civic_Verse/
├── frontend/       # React + Vite
└── backend/        # FastAPI
```

## Run locally

### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: http://127.0.0.1:8000  
Swagger docs: http://127.0.0.1:8000/docs

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

The frontend is configured to call the backend through the Vite proxy at `/api`.
