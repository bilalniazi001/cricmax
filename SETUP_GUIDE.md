Comprehensive Setup Guide for CricMax

## Database Setup

Run these commands to initialize the database:

```bash
cd E:\Programs\CricMax\cricmax
npx prisma generate
npx prisma db push
```

## Access Points

### Admin Panel
- **URL**: http://localhost:3001/admin
- **Dashboard**: View stats about matches and teams
- **Matches**: Create, view, and manage cricket matches
- **Teams**: Add teams to the system

### Frontend
- **Main**: http://localhost:3001 (auto-redirects to /matches)
- **Matches**: http://localhost:3001/matches (displays live, upcoming, and completed matches)

## Features Implemented

### Backend API Routes
- **GET /api/matches** - Fetch all matches (with optional status filter)
- **POST /api/matches** - Create a new match
- **GET /api/matches/[matchId]** - Get match details
- **PUT /api/matches/[matchId]** - Update match status and details
- **DELETE /api/matches/[matchId]** - Delete a match
- **GET /api/matches/[matchId]/live-score** - Get live score
- **POST /api/matches/[matchId]/live-score** - Update live score
- **GET /api/teams** - Fetch all teams
- **POST /api/teams** - Create a new team

### Database Models
- **Team**: Store team information (name, country, logo)
- **Match**: Store match details (teams, venue, status, format)
- **LiveScore**: Track current live score during matches
- **Scorecard**: Store detailed scorecard information
- **Innings**: Store innings-specific data
- **BattingStat**: Track batting statistics for players
- **BowlingStat**: Track bowling statistics for players
- **Commentary**: Store ball-by-ball commentary
- **Squad**: Store team squads for matches

### Admin Panel Features
1. **Dashboard**
   - View total matches, live matches, upcoming matches
   - View total number of teams
   - Quick action buttons

2. **Teams Management**
   - Create new teams
   - View all teams in a table
   - Set team name, country, shortcode, and logo

3. **Matches Management**
   - Create new matches with all details
   - Select home and away teams
   - Set match format (Test, ODI, T20)
   - Set match status (scheduled, live, completed)
   - Set venue, city, country, start time

## Workflow

### Adding Teams First
1. Go to http://localhost:3001/admin/teams
2. Click "Add New Team"
3. Fill in team details:
   - Team Name (e.g., "India")
   - Short Code (e.g., "IND")
   - Country (e.g., "India")
   - Logo URL (optional)
4. Click "Create Team"

### Creating Matches
1. Go to http://localhost:3001/admin/matches
2. Click "Create Match"
3. Fill in match details:
   - Match Title (e.g., "India vs Pakistan")
   - Series (e.g., "World Cup 2024")
   - Format (Test, ODI, T20)
   - Status (Scheduled, Live, Completed)
   - Venue and location details
   - Start Time
   - Select Home and Away Teams
4. Click "Create Match"

### Viewing Matches
- Frontend will automatically display matches by status:
  - **Live Matches**: Red badge, real-time updates
  - **Upcoming Matches**: Blue badge, scheduled status
  - **Completed Matches**: Gray badge, final results

## Data Structure

### Match Object
```json
{
  "id": "unique-id",
  "title": "India vs Pakistan",
  "series": "World Cup 2024",
  "format": "ODI",
  "status": "scheduled",
  "venue": "Lord's",
  "city": "London",
  "country": "England",
  "startTime": "2024-02-16T15:30:00Z",
  "homeTeamId": "team-id",
  "awayTeamId": "team-id",
  "homeTeam": { team object },
  "awayTeam": { team object },
  "liveScore": { live score object },
  "result": "India won by 50 runs",
  "manOfTheMatch": "Player Name"
}
```

### Team Object
```json
{
  "id": "unique-id",
  "name": "India",
  "shortCode": "IND",
  "country": "India",
  "logo": "https://example.com/logo.png"
}
```

## Next Steps

1. **Install dependencies**: `npm install` (if not done)
2. **Initialize database**: `npx prisma db push`
3. **Start dev server**: `npm run dev`
4. **Create teams** in admin panel first
5. **Create matches** and assign teams
6. **View matches** on the frontend

## Troubleshooting

If you get Prisma errors:
1. Delete `prisma/dev.db` if it exists
2. Run `npx prisma db push` again

If you see "No matches available":
- You need to create teams first, then matches
- Make sure both home and away teams are selected

If API doesn't return data:
- Check browser console for errors
- Check that matches were created in admin panel
- Verify database connection in `.env.local`
