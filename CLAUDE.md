# UPI Payments App

## Project Structure
- `frontend/` — Next.js 15 (App Router, TypeScript, Tailwind, Shadcn/UI)
- `backend/` — Python FastAPI with SQLite (SQLAlchemy ORM)

## Running
- Backend: `cd backend && pip install -r requirements.txt && python run.py` (port 8000)
- Frontend: `cd frontend && npm install && npm run dev` (port 3000)

## Key Patterns
- Backend API base: `http://localhost:8000`
- Frontend uses `src/lib/api.ts` for all backend calls
- UPI URL format: `upi://pay?pa={vpa}&pn={name}&am={amount}&cu=INR&tr={ref}`
- QR codes generated server-side (Python `qrcode` library), returned as base64 PNG
- Payment link expiry enforced server-side via wrapper redirect at `/pay/[id]`
- Form validation uses Zod schemas in `src/lib/validators.ts`
