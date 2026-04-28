# 🎮 Stellar Games

A modern game discovery platform built with React and TypeScript. Browse games, explore details, manage your wishlist, and filter by genre, platform, and tags — all powered by a dedicated backend API.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [API Reference](#api-reference)

---

## Features

- 🔍 **Game Discovery** — Browse, search, and filter games by genre, platform, sort order, and tags
- 🎬 **Image Slider** — Game detail pages show a screenshot carousel with thumbnail navigation
- ⭐ **Ratings** — Visual rating breakdown (Exceptional / Recommended / Meh / Skip)
- 🛒 **Where to Buy** — Store links (Steam, GOG, Epic, PlayStation Store, Xbox Store)
- 📋 **Collapsible Sections** — About and System Requirements expand/collapse with smooth animation
- 🏷️ **Tag Filtering** — Click any tag on a game card or detail page to filter the full library
- ❤️ **Wishlist** — Save and manage games across sessions (requires account)
- 🕐 **Recently Viewed** — Automatically tracks your browsing history
- 👤 **User Accounts** — Register, login, update profile, avatar, email, and password
- 🌗 **Dark / Light Mode** — Toggleable color scheme
- 📱 **Responsive** — Works across desktop and mobile

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite 4 |
| UI Library | Chakra UI v2 |
| Animation | Framer Motion |
| Routing | React Router v7 |
| HTTP Client | Axios |
| Icons | React Icons |

---

## Project Structure

```
stellargames/
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images and static files
│   ├── components/          # Reusable UI components
│   │   ├── GameCard.tsx         # Game card with hover screenshots & tags
│   │   ├── GameDetailPage.tsx   # Full game detail with slider & sections
│   │   ├── GamesGrid.tsx        # Paginated game grid
│   │   ├── NavBar.tsx           # Top navigation
│   │   ├── GenreList.tsx        # Sidebar genre filter
│   │   ├── PlatformSelector.tsx # Platform dropdown filter
│   │   ├── SortSelector.tsx     # Sort order dropdown
│   │   └── ...
│   ├── hooks/               # Custom React hooks
│   │   ├── useGame.ts           # Fetch single game details
│   │   ├── useGames.ts          # Fetch & filter game list
│   │   ├── useGenres.ts         # Fetch genre list
│   │   ├── usePlatformsList.ts  # Fetch platform list
│   │   └── useWishlistGames.ts  # Fetch user wishlist
│   ├── layouts/             # Page layout wrappers
│   │   ├── AppLayout.tsx        # Main app shell with nav & sidebar
│   │   └── AuthLayout.tsx       # Auth pages layout
│   ├── pages/               # Route-level page components
│   │   ├── HomePage.tsx
│   │   ├── GameDetailPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── WishlistPage.tsx
│   │   └── RecentlyViewedPage.tsx
│   ├── services/            # API client & utilities
│   │   ├── apiClient.ts         # Axios instance + all API routes
│   │   ├── AuthContext.tsx      # Auth state provider
│   │   └── image-url.ts         # Image URL helpers
│   ├── config/
│   │   └── appConfig.ts         # App-level config (reads env vars)
│   ├── types.ts             # Shared TypeScript types (GameQuery, etc.)
│   └── utils/               # Utility functions
│       ├── recentlyViewed.ts
│       ├── wishlist.ts
│       └── backgroundImage.ts
├── .env                     # Local environment variables (not committed)
├── .env.example             # Example environment file
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A running instance of the **Stellar Games backend API**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/rjbinghay/stellargames.git
cd stellargames

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Then edit .env with your values (see Environment Variables section)

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Environment Variables

Create a `.env` file in the project root. All variables must be prefixed with `VITE_` to be exposed to the frontend.

| Variable | Required | Default | Description |
|---|---|---|---|
| `VITE_API_BASE_URL` | ✅ Yes | `http://localhost:8000` | Base URL of the Stellar Games backend API |
| `VITE_APP_BASE_PATH` | ❌ No | `/` | Base path if the app is deployed to a subdirectory (e.g. `/stellargames`) |

### Example `.env`

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:8000

# Base path (only needed for subdirectory deployments)
# VITE_APP_BASE_PATH=/stellargames
```

### Example `.env.production`

```env
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_APP_BASE_PATH=/
```

> ⚠️ Never commit your `.env` file. Add it to `.gitignore`.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server with hot reload |
| `npm run build` | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |

---

## Deployment

### Build for Production

```bash
npm run build
```

This outputs a production-ready bundle to the `dist/` folder.

### Deploying to a Subdirectory

If your app lives at a path like `https://yourdomain.com/stellargames`, set:

```env
VITE_APP_BASE_PATH=/stellargames
```

Vite will automatically configure the base path for all assets and routes.

### Deploying to a Static Host (Netlify, Vercel, etc.)

1. Set build command to `npm run build`
2. Set publish directory to `dist`
3. Add your environment variables in the host's dashboard
4. For client-side routing to work, configure redirects so all routes point to `index.html`:

**Netlify** — create `public/_redirects`:
```
/* /index.html 200
```

**Vercel** — create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Deploying to a Traditional Server (Nginx)

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/stellargames/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

---

## API Reference

The app communicates with the Stellar Games backend through these endpoints:

### Auth
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/users/login` | Log in |
| `POST` | `/users/register` | Register new account |
| `POST` | `/auth/refresh` | Refresh auth token |
| `POST` | `/auth/logout` | Log out |

### Users
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users/me` | Get current user profile |
| `PUT` | `/users/me/avatar` | Update avatar |
| `PUT` | `/users/me/password` | Update password |
| `PUT` | `/users/me/email` | Update email |

### Wishlist
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users/me/wishlist` | Get wishlist |
| `POST` | `/users/me/wishlist` | Add game to wishlist |
| `DELETE` | `/users/me/wishlist/:gameId` | Remove game from wishlist |

### Games
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/stellar/games` | Get all games (with screenshots, genres, tags) |
| `GET` | `/stellar/games/search` | Search games |
| `GET` | `/stellar/genres` | Get all genres |
| `GET` | `/stellar/game_details/:id` | Get full game detail (ratings, stores, requirements) |

---

## App Configuration

Beyond environment variables, some visual settings can be adjusted directly in `src/config/appConfig.ts`:

```ts
export const AUTH_BACKGROUND_OPACITY = 0.02;     // Opacity of auth page background image
export const APP_BACKGROUND_OPACITY = 0.02;      // Opacity of home page background image
export const GAME_DETAIL_BACKGROUND_OPACITY = 0.02; // Opacity of game detail background
export const LAYOUT_WIDTH = "1440px";            // Max content width
```

---

## License

Private project — all rights reserved.
