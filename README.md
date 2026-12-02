# Imaginaria — Browser Design Studio

A **Photoshop/Canva-style design editor that runs in the browser**, built for composing social-media creatives (posts, stories, ads). Originally prototyped in Google AI Studio and then extended into a three-tier app. It is the standalone ancestor of the *Visual Lab* editor that I later embedded in [NanoAI](https://github.com/Noobkiller89/nanoai-social-automation).

## What it does
- **Canvas editing with fabric.js:** select, pan, draw (brush types and colors), text, shapes (rectangle, circle, triangle, star, hexagon, line, arrow), QR code, point crop, background color, recenter and zoom.
- **Layers panel:** list, bring forward / send backward, delete.
- **Inspector:** opacity, rotation, flip X/Y, filters, edge refinement, brush settings, color picker that can sample a color from the screen.
- **Asset and brand library:** upload images (up to 10 MB), store logos and color palettes per brand, reuse them with one click, web image search.
- **Templates** and a "Bulk generate" action for producing several variants.
- **Project autosave** ("Saving… / Saved locally") with load-project, undo/redo and a grid toggle.
- **Multi-format export:** PNG, JPG and WebP with adjustable quality, processed on the server with `sharp`.

## Architecture
```
frontend/   React + TypeScript + Vite + Tailwind + fabric.js + motion
backend/    Node + Express + better-sqlite3 + sharp   (port 4001)
python/     FastAPI image engine                      (port 8000)
```
| Layer | Responsibility |
|---|---|
| **Frontend** (`App.tsx`, `Toolbar`, `Inspector`, `LayersPanel`, `AssetLibrary`, `ExportModal`, `Header`) | The editor UI and all canvas logic. |
| **Backend** (`server.ts`) | `POST /api/projects/auto` and `GET /api/projects/:id` (autosave and restore a project as JSON in SQLite), `POST /api/export` (PNG/JPG/WebP conversion), `GET/POST /api/assets` and `DELETE /api/brand/:id` (assets and brand kit). |
| **Python engine** (`app.py`) | Endpoints for one-click background removal (`rembg`), dominant-color palette extraction (K-Means) and high-resolution server render. **These are scaffolded and return mocked responses**: the heavy libraries are commented out until installed in a full environment. |

## Run locally
```bash
# backend
cd backend && npm install && npm run dev       # http://localhost:4001
# frontend
cd frontend && npm install && npm run dev
# optional python engine
cd python && pip install -r requirements.txt && python app.py
```
Set `GEMINI_API_KEY` in a local `.env` only if you enable the AI features.

## Status
Working prototype and design reference. I kept the Python engine honest as a scaffold rather than claim features it does not yet have.

Author: **Erick Ricaurte** — Quito, Ecuador
