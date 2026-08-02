# Dream League Tournament Arena

A complete frontend-only tournament platform UI built with Next.js App Router and TailwindCSS.

## Features

- **Landing Page** - Hero section, features, how it works, footer
- **Auth Pages** - Login and multi-step registration
- **Dashboard** - Stats, quick actions, active tournaments, upcoming matches
- **Tournament Lobby** - Search, filter, sort tournaments with join functionality
- **Tournament Detail** - Bracket visualization, player list, match cards, prize distribution
- **Match Page** - Score submission, screenshot upload, dispute filing
- **Wallet** - Balance card, transaction history, deposit/withdraw modals
- **Profile** - Stats, match history, achievements, rank progress
- **Admin Panel** - Users, tournaments, and disputes management tables

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TailwindCSS 3
- Lucide React (icons)
- Mock data (no backend)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  ├── page.js              # Landing page
  ├── layout.js            # Root layout
  ├── globals.css          # Global styles
  ├── login/page.js        # Login page
  ├── register/page.js     # Registration page
  ├── dashboard/page.js    # User dashboard
  ├── tournaments/page.js  # Tournament lobby
  ├── tournaments/[id]/    # Tournament detail
  ├── match/[id]/          # Match page
  ├── wallet/page.js       # Wallet page
  ├── profile/page.js      # Profile page
  └── admin/page.js        # Admin panel

components/
  ├── Navbar.js            # Navigation bar
  ├── Sidebar.js           # Dashboard sidebar
  ├── TournamentCard.js    # Tournament card component
  ├── MatchCard.js         # Match card component
  ├── WalletCard.js        # Wallet balance card
  ├── Bracket.js           # Tournament bracket UI
  ├── Modal.js             # Reusable modal
  ├── Toast.js             # Notification toast
  ├── SkeletonCard.js      # Loading skeletons
  └── EmptyState.js        # Empty state component

data/
  └── mockData.js          # All mock data
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Marketing page with hero, features, CTA |
| Login | `/login` | Sign in form |
| Register | `/register` | Multi-step registration |
| Dashboard | `/dashboard` | User dashboard with stats |
| Tournaments | `/tournaments` | Tournament lobby with filters |
| Tournament Detail | `/tournaments/[id]` | Bracket, players, matches |
| Match | `/match/[id]` | Submit results, disputes |
| Wallet | `/wallet` | Balance, transactions |
| Profile | `/profile` | Stats, history, achievements |
| Admin | `/admin` | Users, tournaments, disputes |
