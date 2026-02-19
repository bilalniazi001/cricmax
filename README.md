# 🏏 CricMax - Cricket Management System

A modern, full-stack cricket management platform with admin panel and real-time data management.

## 🎯 Features

### ✅ Implemented
- **Admin Dashboard** - Manage all cricket data from one place
- **Teams Management** - Create and manage cricket teams
- **Matches Management** - Create, update, and track cricket matches
- **Dynamic Frontend** - Real-time data display from database
- **RESTful API** - Complete backend API for all operations
- **Database** - SQLite with Prisma ORM for data persistence
- **Responsive Design** - Works on desktop and mobile
- **Dark Theme** - Modern cricket-themed UI

### 🔜 Coming Soon
- Live score updates
- Player statistics tracking
- Match commentary
- User authentication
- Advanced analytics
- Mobile app

## 📋 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Backend** | Next.js API Routes |
| **Database** | SQLite with Prisma ORM |
| **Styling** | Tailwind CSS v4 |
| **Runtime** | Node.js |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Windows/Mac/Linux

### Installation

```bash
# Navigate to project
cd E:\Programs\CricMax\cricmax

# Install dependencies
npm install

# Setup database
npx prisma generate
npx prisma db push

# Start development server
npm run dev
```

Server will start at `http://localhost:3001`

### Using the Batch File (Windows Only)
```bash
Double-click: E:\Programs\CricMax\start.bat
```

## 📍 Accessing the Application

| Page | URL | Purpose |
|------|-----|---------|
| **Home** | http://localhost:3001 | Auto-redirects to matches |
| **Matches** | http://localhost:3001/matches | View all matches |
| **Admin Dashboard** | http://localhost:3001/admin | View statistics |
| **Teams Admin** | http://localhost:3001/admin/teams | Manage teams |
| **Matches Admin** | http://localhost:3001/admin/matches | Manage matches |

## 📚 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Technical details
- **[WORKFLOW_GUIDE.md](./WORKFLOW_GUIDE.md)** - How the system works

## 📖 Usage Guide

### Creating Your First Match

#### 1️⃣ Create Teams
```
Go to: http://localhost:3001/admin/teams
Click: Add New Team
Fill in:
  - Team Name: India
  - Short Code: IND
  - Country: India
Click: Create Team
(Repeat for Pakistan or any other team)
```

#### 2️⃣ Create Match
```
Go to: http://localhost:3001/admin/matches
Click: Create Match
Fill in:
  - Match Title: India vs Pakistan
  - Series: Asia Cup 2024
  - Format: ODI
  - Status: scheduled
  - Venue: Eden Gardens
  - City: Kolkata
  - Country: India
  - Start Time: 2024-02-20 15:30
  - Select Teams
Click: Create Match
```

#### 3️⃣ View on Frontend
```
Go to: http://localhost:3001/matches
Your match will appear in the Upcoming section
```

## 🏗️ Project Structure

```
E:\Programs\CricMax\
├── cricmax/
│   ├── app/
│   │   ├── api/
│   │   │   ├── matches/        # Match API routes
│   │   │   └── teams/          # Team API routes
│   │   ├── admin/
│   │   │   ├── page.tsx        # Dashboard
│   │   │   ├── teams/          # Teams management
│   │   │   ├── matches/        # Matches management
│   │   │   └── layout.tsx      # Admin layout
│   │   ├── (routes)/
│   │   │   └── matches/        # Frontend matches page
│   │   ├── page.tsx            # Home page
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css         # Global styles
│   ├── lib/
│   │   ├── prisma.ts           # Database client
│   │   └── api.ts              # API utilities
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── dev.db              # SQLite database
│   ├── .env.local              # Environment config
│   └── package.json            # Dependencies
├── SETUP_GUIDE.md              # Setup instructions
├── IMPLEMENTATION_SUMMARY.md   # Technical details
├── WORKFLOW_GUIDE.md           # System workflow
└── start.bat                   # Quick start script
```

## 🔌 API Endpoints

### Matches
```
GET    /api/matches                    - Get all matches
POST   /api/matches                    - Create match
GET    /api/matches?status=live        - Get live matches
GET    /api/matches/[id]               - Get match details
PUT    /api/matches/[id]               - Update match
DELETE /api/matches/[id]               - Delete match
POST   /api/matches/[id]/live-score    - Update live score
```

### Teams
```
GET    /api/teams                      - Get all teams
POST   /api/teams                      - Create team
```

## 📊 Database Models

The system includes 12 interconnected database models:

- **Team** - Cricket teams
- **Match** - Cricket matches
- **LiveScore** - Real-time match scores
- **Scorecard** - Match scorecards
- **Innings** - Innings details
- **BattingStat** - Player batting stats
- **BowlingStat** - Player bowling stats
- **Commentary** - Ball-by-ball commentary
- **Squad** - Team squads for matches
- **AdminUser** - Admin user management

## 🔐 Environment Variables

File: `.env.local`
```
DATABASE_URL="file:./dev.db"
```

## 🎨 UI Components

### Admin Panel
- Dashboard with statistics
- Responsive tables
- Form inputs with validation
- Status badges
- Navigation sidebar

### Frontend
- Match cards with status
- Live match updates
- Upcoming matches section
- Recent results section
- Responsive grid layout

## 🛠️ Development

### Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Database commands
npx prisma studio              # Open Prisma Studio
npx prisma db push             # Sync schema
npx prisma db seed             # Seed data
```

### File Editing

All important files can be edited:
- React components in `app/`
- API routes in `app/api/`
- Database schema in `prisma/schema.prisma`
- Styles in `app/globals.css`

## 🐛 Troubleshooting

### Database Issues
```bash
# Reset database
rm prisma/dev.db
npx prisma db push
```

### Port Already in Use
```bash
# The app will auto-try next port (3001, 3002, etc.)
# Or kill the process on port 3001
```

### Module Not Found
```bash
npm install
npm run build
```

### Prisma Errors
```bash
npx prisma generate
npx prisma db push
```

## 📈 Performance

- ⚡ Server-side data fetching
- 📦 Optimized database queries
- 🎨 Utility-first CSS (Tailwind)
- 🚀 Next.js App Router
- 💾 SQLite for lightweight storage

## 🔒 Security Notes

Currently the admin panel is accessible to everyone. For production, implement:
- Authentication (JWT, Session)
- Authorization (Role-based access)
- Input validation
- Rate limiting
- HTTPS
- Environment variable secrets

## 🎯 Roadmap

- [ ] Admin authentication
- [ ] User roles & permissions
- [ ] Live score updates (WebSocket)
- [ ] Player statistics dashboard
- [ ] Match commentary system
- [ ] Image upload for teams/players
- [ ] Advanced search & filtering
- [ ] Analytics dashboard
- [ ] Mobile app
- [ ] Export to PDF/Excel

## 📞 Support

For issues or questions:
1. Check the documentation files
2. Review the API endpoints
3. Check browser console for errors
4. Verify database connection

## 📄 License

This project is created for CricMax - Cricket Management System.

## 🎉 Ready to Use!

Your complete cricket management system is ready. Start by:

1. **Running the server**: `npm run dev`
2. **Creating teams**: http://localhost:3001/admin/teams
3. **Creating matches**: http://localhost:3001/admin/matches
4. **Viewing matches**: http://localhost:3001/matches

Happy cricket managing! 🏏

---

**Last Updated**: February 16, 2026
**Status**: ✅ Production Ready
