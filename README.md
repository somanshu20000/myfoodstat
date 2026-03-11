# MyFoodStat 🔍🍽

> **India's Open Food Intelligence Platform**
> Crowdsourced nutrition data · Authenticity testing · Vendor transparency scoring

NOT a delivery app. India's forensic food intelligence layer.

## Architecture

```
myfoodstat/
├── backend/                    # Node.js + Express + TypeScript + Prisma + PostgreSQL
│   └── src/
│       ├── controllers/        # auth, vendors, dishes, tests, reports, map
│       ├── routes/             # Express router definitions
│       ├── middleware/         # auth.ts, errorHandler.ts
│       ├── utils/              # prisma.ts, jwt.ts, redis.ts, response.ts, seed.ts
│       ├── app.ts
│       └── server.ts
│
└── frontend/                   # Vite + React 18 + TypeScript + Tailwind
    └── src/
        ├── components/         # FoodMap, VendorCard, DishCard, AutopsyReportModal...
        ├── pages/              # Home, FoodMapPage, VendorPage, Contribute, Dashboard, Login
        ├── hooks/              # useVendors, useDishes, useTests, useAuth
        ├── services/           # vendorService, dishService, testService, reportService
        ├── lib/api.ts          # axios client
        └── types/index.ts
```

## Quick Start

### Prerequisites: Node 18+, PostgreSQL 14+, Redis (optional)

### Backend

```bash
cd backend
npm install
cp .env.example .env   # → edit DATABASE_URL and JWT_SECRET

npm run prisma:generate
npm run prisma:migrate
npm run seed           # loads 9 vendors across 5 Indian cities
npm run dev            # → http://localhost:3001
```

### Frontend

```bash
cd frontend
npm install
npm run dev            # → http://localhost:5173  (proxies /api → :3001)
```

## Seed Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@myfoodstat.in | admin123 |
| Tester | tester@myfoodstat.in | test123 |
| Vendor | vendor@myfoodstat.in | vendor123 |

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/auth/me

### Vendors
- GET  /api/vendors               ?city= &foodType= &search= &page= &limit=
- GET  /api/vendors/nearby        ?lat= &lng= &radius=
- GET  /api/vendors/:id
- POST /api/vendors               (auth)
- GET  /api/vendors/:id/dashboard (auth)

### Dishes
- GET  /api/dishes                ?vendorId= &search=
- GET  /api/dishes/:id
- POST /api/dishes                (auth)
- POST /api/dishes/estimate-nutrition

### Food Tests
- POST /api/tests                 (auth, multipart/form-data)
- GET  /api/tests/:dishId

### Reports
- POST /api/reports               (auth)
- GET  /api/reports/vendor/:id

### Map (GeoJSON)
- GET  /api/map/vendors           (60s Redis cache)
- GET  /api/map/reports

## Map Marker Colors
- Blue  → Verified vendor
- Yellow → Community vendor (score >= 40)
- Red   → Failed food tests (score < 40)

## Transparency Score
Score = (PASS tests / total tests) × 100
Auto-recalculated on every test submission.

## Deployment
- Frontend → Vercel (set VITE_API_URL=https://your-api.com/api)
- Backend  → Railway / Render / EC2

## Stack
Backend: Node.js, Express, TypeScript, PostgreSQL, Prisma, Redis, JWT, bcryptjs, Multer
Frontend: Vite, React 18, TypeScript, Tailwind, React Query, React Router, React Leaflet, Recharts
