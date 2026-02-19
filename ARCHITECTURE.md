# 🏏 CricMax - System Architecture Overview

```
╔════════════════════════════════════════════════════════════════════════════╗
║                    CRICKET MAX - COMPLETE SYSTEM                           ║
╚════════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────────┐
│                          PRESENTATION LAYER                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────┐      ┌────────────────────────────┐        │
│  │   ADMIN PANEL              │      │   PUBLIC FRONTEND          │        │
│  │   /admin                   │      │   /matches                 │        │
│  │                            │      │                            │        │
│  │  • Dashboard               │      │  • Live Matches            │        │
│  │  • Teams Management        │      │  • Upcoming Matches        │        │
│  │  • Matches Management      │      │  • Completed Matches       │        │
│  │  • Data Entry Forms        │      │  • Real-time Updates       │        │
│  └────────────────────────────┘      └────────────────────────────┘        │
│                                                                              │
│  Built with: React 19 + TypeScript + Tailwind CSS v4                       │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┴─────────────────┐
                    │                                   │
                    ▼                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          API LAYER                                          │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐         ┌──────────────────┐                        │
│  │ MATCHES API      │         │ TEAMS API        │                        │
│  │                  │         │                  │                        │
│  │ GET /matches     │         │ GET /teams       │                        │
│  │ POST /matches    │         │ POST /teams      │                        │
│  │ PUT /[matchId]   │         │                  │                        │
│  │ DELETE /[matchId]          │                  │                        │
│  │ POST /live-score │         │                  │                        │
│  │ GET /live-score  │         │                  │                        │
│  └──────────────────┘         └──────────────────┘                        │
│                                                                              │
│  Built with: Next.js API Routes + TypeScript                               │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┴─────────────────┐
                    │                                   │
                    ▼                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        DATA ACCESS LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                      PRISMA ORM                                       │   │
│  │                                                                        │   │
│  │  • Query builder      • Type safety       • Migrations               │   │
│  │  • Relationships      • Transactions      • Error handling           │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                      │                                       │
│                                      ▼                                       │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │                     SQLITE DATABASE                                   │   │
│  │                                                                        │   │
│  │  File: prisma/dev.db                                                 │   │
│  │  Type: Relational                                                    │   │
│  │  Tables: 10                                                          │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘


╔════════════════════════════════════════════════════════════════════════════╗
║                     DATABASE SCHEMA DIAGRAM                                ║
╚════════════════════════════════════════════════════════════════════════════╝

    ┌─────────────┐                      ┌─────────────┐
    │    TEAM     │◄────────┬───────────►│    MATCH    │
    ├─────────────┤         │            ├─────────────┤
    │ id (PK)     │         │            │ id (PK)     │
    │ name        │    (1:N)│ (1:N)      │ title       │
    │ shortCode   │         │            │ series      │
    │ country     │         │            │ format      │
    │ logo        │         │            │ status      │
    └─────────────┘         │            │ venue       │
          │                 │            │ startTime   │
          │                 │            │ homeTeamId  │
          │                 │            │ awayTeamId  │
          │                 │            └─────────────┘
          │                 │                  │
          │                 ▼                  │
          │            ┌──────────────┐        │
          │            │  LIVECORE    │        │
          │            ├──────────────┤        │
          │            │ homeScore    │        │
          │            │ awayScore    │        │
          │            │ currentRun   │        │
          │            └──────────────┘        │
          │                                    │
          │            ┌──────────────┐        │
          │            │ SCORECARD    │        │
          │            ├──────────────┤        │
          │            │ matchId      │◄───────┘
          │            │ innings[]    │
          │            └──────────────┘
          │                  │
          │                  ▼
          │            ┌──────────────┐
          │            │   INNINGS    │
          │            ├──────────────┤
          │            │ runs         │
          │            │ wickets      │
          │            │ overs        │
          │            └──────────────┘
          │                  │
          ├──────┬───────────┤
          │      │           │
          ▼      ▼           ▼
    ┌──────────────────────────────┐
    │   BATTING STAT   │  BOWLING STAT  │
    ├──────────────────────────────┤
    │ playerName       │ playerName     │
    │ runs             │ overs          │
    │ balls            │ wickets        │
    │ fours/sixes      │ economy        │
    └──────────────────────────────┘


╔════════════════════════════════════════════════════════════════════════════╗
║                      FILE STRUCTURE                                        ║
╚════════════════════════════════════════════════════════════════════════════╝

cricmax/
│
├── 📂 app/
│   ├── 📂 api/
│   │   ├── 📂 matches/
│   │   │   ├── route.ts ...................... (GET/POST matches)
│   │   │   └── 📂 [matchId]/
│   │   │       ├── route.ts .............. (GET/PUT/DELETE match)
│   │   │       └── 📂 live-score/
│   │   │           └── route.ts ......... (Live score endpoints)
│   │   └── 📂 teams/
│   │       └── route.ts ........................ (GET/POST teams)
│   │
│   ├── 📂 admin/
│   │   ├── layout.tsx ......................... (Admin sidebar layout)
│   │   ├── page.tsx ........................... (Dashboard)
│   │   ├── 📂 teams/
│   │   │   └── page.tsx ............. (Teams management page)
│   │   └── 📂 matches/
│   │       └── page.tsx ............. (Matches management page)
│   │
│   ├── 📂 (routes)/
│   │   └── 📂 matches/
│   │       └── page.tsx ..................... (Frontend matches page)
│   │
│   ├── page.tsx ............................... (Home - redirects)
│   ├── layout.tsx .......................... (Root layout)
│   └── globals.css ......................... (Tailwind styles)
│
├── 📂 lib/
│   ├── prisma.ts ........................... (Prisma client)
│   └── api.ts ............................. (API utilities)
│
├── 📂 prisma/
│   ├── schema.prisma ..................... (Database schema)
│   └── dev.db ............................ (SQLite database)
│
├── .env.local ............................. (Environment config)
├── package.json .......................... (Dependencies)
└── ...


╔════════════════════════════════════════════════════════════════════════════╗
║                    WORKFLOW FLOW DIAGRAM                                   ║
╚════════════════════════════════════════════════════════════════════════════╝

CREATING DATA:
═════════════════════════════════════════════════════════════════════════════

User Opens Admin Panel
        │
        ▼
   Fills Form
   (Team Name, Match Details, etc.)
        │
        ▼
  Submits Form
        │
        ▼
   React Component
  (onSubmit handler)
        │
        ▼
   fetch('POST /api/...')
        │
        ▼
   API Route Handler
        │
        ▼
   Prisma Create/Update
        │
        ▼
   SQLite Database
   (Data Persisted)
        │
        ▼
   Response Sent Back
        │
        ▼
   Frontend Updated
   (Table/List Refreshed)


READING DATA:
═════════════════════════════════════════════════════════════════════════════

User Visits Frontend
   /matches
        │
        ▼
  React Component Mounts
   (useEffect)
        │
        ▼
  fetch('GET /api/matches')
        │
        ▼
   API Route Handler
        │
        ▼
   Prisma Find/Query
        │
        ▼
   SQLite Database
   (Data Fetched)
        │
        ▼
   Data Transformed
        │
        ▼
   JSON Response Sent
        │
        ▼
  Component State Updated
        │
        ▼
  UI Rendered
   (Matches Displayed)


╔════════════════════════════════════════════════════════════════════════════╗
║                    QUICK ACCESS URLS                                       ║
╚════════════════════════════════════════════════════════════════════════════╝

Admin Panel
├── Dashboard ..................... http://localhost:3001/admin
├── Teams Management ............. http://localhost:3001/admin/teams
└── Matches Management ........... http://localhost:3001/admin/matches

Frontend
├── Home (Redirect) ............... http://localhost:3001
└── Matches Display ............... http://localhost:3001/matches

API Endpoints
├── Matches (List/Create) ......... http://localhost:3001/api/matches
├── Match (Single) ................ http://localhost:3001/api/matches/[id]
├── Live Score .................... http://localhost:3001/api/matches/[id]/live-score
└── Teams (List/Create) ........... http://localhost:3001/api/teams


╔════════════════════════════════════════════════════════════════════════════╗
║                   IMPLEMENTATION COMPLETE ✅                               ║
╚════════════════════════════════════════════════════════════════════════════╝

System Status: READY TO USE

Components Implemented:
  ✅ Database (10 models)
  ✅ API Routes (6 endpoints)
  ✅ Admin Panel (3 pages)
  ✅ Frontend (Dynamic data)
  ✅ Documentation (5 guides)

Ready for:
  ✅ Development
  ✅ Testing
  ✅ Production Deployment

Next Steps:
  1. Run: npm run dev
  2. Create teams in /admin/teams
  3. Create matches in /admin/matches
  4. View matches in /matches

═══════════════════════════════════════════════════════════════════════════════
