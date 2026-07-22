# FabricIQ — Inspection Officer Console (Frontend)

Premium SaaS-styled frontend for PS6: Fabric Defect Detection System.
Styled in the Stripe/Linear/Vercel enterprise-dashboard direction: white surfaces,
blue (#2563EB) primary accent, emerald/red/amber status colors, glassmorphism topbar,
rounded cards, soft shadows.

## Run it
```
npm install
npm run dev
```

## What's included
- **Upload Mode** — drag/drop image, AI-style scan animation, bounding box overlay,
  quality score gauge (0–100, grade A–D), AI recommendation cards per defect type,
  "View Full Report" → opens the Fabric Details page.
- **Live Feed Mode** — webcam stream, live bounding boxes, live defect counter.
- **Fabric Details / Inspection Report page** — fabric metadata (ID, batch, supplier,
  material, color, roll length), annotated image, quality score, defect list,
  recommendation panel, inspection timeline, Approve Shipment / Download PDF buttons (UI only).

This build intentionally ships **one role (Inspection Officer)** fully realized rather
than stubbing four separate dashboards (Admin/Manager/Inspector/Shipping) — that scope
didn't fit a hackathon build and isn't part of the PS6 scoring criteria. The visual
system here is built to extend cleanly if you want to add more views later.

## Connecting the real backend
In `src/mockData.js`, set:
```js
export const USE_MOCK = false;
```
Then point these at your FastAPI backend:
- `POST http://localhost:8000/analyze` — multipart form-data, field name `image`
- `ws://localhost:8000/ws/analyze` — sends `{ "image": "<base64 jpeg>" }`, one message per frame

Both must return:
```json
{
  "defects": [
    { "type": "hole", "confidence": 0.92, "bbox": [0.12, 0.18, 0.28, 0.34], "severity": "high" }
  ],
  "clean": false
}
```
`bbox` = `[x_min, y_min, x_max, y_max]` normalized 0–1. `severity` = `"high" | "medium" | "low"`.

## Structure
```
src/
  App.jsx                     - view routing: dashboard (upload/live) <-> report
  mockData.js                 - USE_MOCK flag, mock responses, recommendation engine, quality score calc
  components/
    Topbar.jsx                 - glass navbar, mode switch, notif/avatar
    UploadMode.jsx
    LiveMode.jsx
    FabricDetails.jsx          - full inspection report page
    BoundingBoxOverlay.jsx     - shared SVG overlay
    ResultsPanel.jsx           - shared score + defect list + recommendations
    QualityScore.jsx           - circular gauge (score + grade)
    RecommendationCard.jsx     - per-defect recommendation + status badge
```

## Extending the recommendation engine
Add new defect types and their recommended action/time/cost in `RECOMMENDATIONS`
inside `src/mockData.js` — the UI picks these up automatically.
