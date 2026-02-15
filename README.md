# UPI Payment Link & Dynamic QR Generator

A responsive dashboard for generating UPI payment links and dynamic QR codes.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn/UI
- **Backend**: Python FastAPI, SQLAlchemy, SQLite
- **QR Generation**: Python `qrcode` library (server-side)

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python run.py
```
API runs at http://localhost:8000 — Swagger docs at http://localhost:8000/docs

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at http://localhost:3000

## Features

- **Generate Payment Link** — Creates UPI intent URL with shareable short link (Copy/WhatsApp/SMS)
- **Generate Dynamic QR** — Creates scannable QR code encoding UPI payment details
- **Payment Redirect** — `/pay/[id]` validates expiry and redirects to UPI app on mobile
- **Dashboard** — Summary stats and recent payment history
