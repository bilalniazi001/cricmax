# CricMax - Complete Workflow Guide

## System Overview

```
┌─────────────────────────────────────────────────────────┐
│                    CRICKET MAX SYSTEM                    │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────────┐         ┌──────────────────┐     │
│  │  Admin Panel     │         │   Frontend       │     │
│  │  /admin          │◄───────►│   /matches       │     │
│  │  (Data Entry)    │         │   (Display)      │     │
│  └────────┬─────────┘         └────────▲─────────┘     │
│           │                            │                │
│           │ Create/Update              │ Fetch          │
│           └────────────┬───────────────┘                │
│                        │                                │
│                  ┌─────▼──────┐                         │
│                  │  API Routes │                        │
│                  │  /api/*     │                        │
│                  └─────┬──────┘                         │
│                        │                                │
│                  ┌─────▼──────┐                         │
│                  │  Database   │                        │
│                  │  (Prisma)   │                        │
│                  │  SQLite     │                        │
│                  └────────────┘                         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

### Creating Data (Admin → Database)

```
Admin Panel (Forms)
    ↓
FormData (JSON)
    ↓
API Route (POST)
    ↓
Prisma (ORM)
    ↓
SQLite Database
```

### Reading Data (Database → Frontend)

```
SQLite Database
    ↓
Prisma (ORM)
    ↓
API Route (GET)
    ↓
React Component
    ↓
User Browser
```

## Complete Workflow Example

### Scenario: Adding "India vs Pakistan" Match

#### STEP 1: Admin Creates Teams (if not exists)

**URL**: `http://localhost:3001/admin/teams`

```
Admin Panel Form:
├── Team Name: India
├── Short Code: IND
├── Country: India
└── Logo: (optional)

POST /api/teams → Database saves Team record
```

**Database Result**:
```json
{
  "id": "team_001",
  "name": "India",
  "shortCode": "IND",
  "country": "India"
}
```

#### STEP 2: Admin Creates Match

**URL**: `http://localhost:3001/admin/matches`

```
Admin Panel Form:
├── Match Title: India vs Pakistan
├── Series: Asia Cup 2024
├── Format: ODI
├── Status: scheduled
├── Venue: Arun Jaitley Stadium
├── City: Delhi
├── Country: India
├── Start Time: 2024-02-20 15:30
├── Home Team: India (team_001)
└── Away Team: Pakistan (team_002)

POST /api/matches → Database saves Match record
```

**Database Result**:
```json
{
  "id": "match_001",
  "title": "India vs Pakistan",
  "series": "Asia Cup 2024",
  "format": "ODI",
  "status": "scheduled",
  "venue": "Arun Jaitley Stadium",
  "city": "Delhi",
  "country": "India",
  "startTime": "2024-02-20T15:30:00Z",
  "homeTeamId": "team_001",
  "awayTeamId": "team_002",
  "homeTeam": { Team object },
  "awayTeam": { Team object }
}
```

#### STEP 3: User Views Matches

**URL**: `http://localhost:3001/matches`

```
React Component (page.tsx)
    ↓
Calls: getUpcomingMatches()
    ↓
GET /api/matches?status=scheduled
    ↓
Prisma queries SQLite
    ↓
Returns Match data with Team details
    ↓
Component displays:

┌─────────────────────────────┐
│   India vs Pakistan         │
│   Asia Cup 2024             │
│   ODI                       │
├─────────────────────────────┤
│   Arun Jaitley Stadium      │
│   Delhi, India              │
├─────────────────────────────┤
│   Upcoming                  │
│   2024-02-20                │
└─────────────────────────────┘
```

## API Endpoints Reference

### Matches

```
GET    /api/matches                    List all matches
POST   /api/matches                    Create match
GET    /api/matches?status=live        Get live matches
GET    /api/matches?status=scheduled   Get upcoming matches
GET    /api/matches?status=completed   Get completed matches
GET    /api/matches/[matchId]          Get match details
PUT    /api/matches/[matchId]          Update match
DELETE /api/matches/[matchId]          Delete match
GET    /api/matches/[matchId]/live-score    Get live score
POST   /api/matches/[matchId]/live-score    Update live score
```

### Teams

```
GET    /api/teams           List all teams
POST   /api/teams           Create team
```

## Component Structure

### Admin Panel Layout

```
AdminLayout
├── Sidebar
│   ├── Dashboard Link
│   ├── Matches Link
│   ├── Teams Link
│   └── Back to Site Link
└── Main Content
    ├── Page Header
    └── Page Content
```

### Teams Admin Page

```
TeamsAdminPage
├── Header + Create Button
├── Form (when showForm = true)
│   ├── Team Name Input
│   ├── Short Code Input
│   ├── Country Input
│   ├── Logo URL Input
│   └── Submit Button
└── Teams Table
    ├── Column: Team Name
    ├── Column: Code
    ├── Column: Country
    └── Column: Created Date
```

### Matches Admin Page

```
MatchesAdminPage
├── Header + Create Button
├── Form (when showForm = true)
│   ├── Match Title Input
│   ├── Series Input
│   ├── Format Dropdown
│   ├── Status Dropdown
│   ├── Venue Input
│   ├── City Input
│   ├── Country Input
│   ├── Start Time Input
│   ├── Home Team Dropdown
│   ├── Away Team Dropdown
│   └── Submit Button
└── Matches Table
    ├── Column: Match
    ├── Column: Series
    ├── Column: Format
    ├── Column: Status
    ├── Column: Venue
    └── Column: Start Time
```

## State Management

### Frontend Fetch Flow

```tsx
useEffect(() => {
  fetchMatches()  // On component mount
}, [])

const fetchMatches = async () => {
  setLoading(true)
  try {
    const res = await fetch('/api/matches')
    const data = await res.json()
    setMatches(data)
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}
```

## Database Relationships

```
Team (1) ─────→ (Many) Match
          └─── (as homeTeam, awayTeam)

Match (1) ──────→ (Many) LiveScore
       ├────────→ (Many) Squad
       ├────────→ (1) Scorecard
       ├────────→ (Many) BattingStat
       ├────────→ (Many) BowlingStat
       └────────→ (Many) Commentary

Squad (1) ───────→ (1) Team
      └─────────→ (1) Match

Scorecard (1) ──→ (1) Match
         └─────→ (Many) Innings

Innings (1) ────→ (Many) BattingStat
      └───────→ (Many) BowlingStat

BattingStat (1) ─→ (1) Match
BowlingStat (1) ─→ (1) Match
```

## Error Handling Flow

```
API Request
    ↓
Try Block
    ├── Success ──→ Return Data
    └── Error ────→ Catch Block
                      ↓
                   Log Error
                      ↓
                   Return Error Response
                      ↓
                   Frontend Shows Message
```

## Security Considerations (To Implement)

- [ ] Admin authentication
- [ ] Admin authorization checks
- [ ] Input validation
- [ ] SQL injection prevention (Prisma handles)
- [ ] CORS configuration
- [ ] Rate limiting
- [ ] Environment variables for secrets

## Performance Optimizations

### Current:
- ✅ Server-side data fetching
- ✅ Efficient database queries with Prisma
- ✅ Tailwind CSS (utility-first)

### Future:
- [ ] Pagination for large datasets
- [ ] Caching strategies
- [ ] Database indexing
- [ ] API response compression
- [ ] Image optimization
- [ ] Lazy loading components

## Testing Workflow

### Manual Testing Checklist

```
1. Database Setup
   [ ] npm install completes
   [ ] npx prisma db push succeeds
   [ ] dev.db file created

2. Admin Panel
   [ ] Dashboard loads at /admin
   [ ] Teams page loads at /admin/teams
   [ ] Matches page loads at /admin/matches

3. Create Team
   [ ] Form displays correctly
   [ ] Can submit team data
   [ ] Team appears in table

4. Create Match
   [ ] Form displays correctly
   [ ] Team dropdowns populated
   [ ] Can submit match data
   [ ] Match appears in table

5. Frontend
   [ ] /matches page loads
   [ ] Matches display by status
   [ ] Data matches admin panel entries

6. API
   [ ] /api/matches returns data
   [ ] /api/teams returns data
   [ ] Status filtering works
```

---

**This complete system is now ready for development and testing!**
