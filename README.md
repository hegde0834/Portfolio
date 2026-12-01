# Akshay Madhukeshwar Hegde — Developer Portfolio

A full-stack personal developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Node.js**, and **Express.js**, integrated with the **GitHub REST API** (`hegde0834`).

## Project Structure

```
portfolio/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── public/             # Static assets & printable resume
│   └── src/
│       ├── components/     # Navbar, Footer, ProjectModal, ProjectVisual, etc.
│       ├── sections/       # Hero, About, Skills, Projects, GitHub, Education, Journey, Contact
│       ├── pages/          # HomePage, NotFoundPage
│       ├── hooks/          # usePortfolioData, useTheme
│       ├── services/       # API client with GitHub fallback
│       ├── data/           # Editable portfolio & skills data
│       └── styles/         # Tailwind & theme CSS variables
├── server/                 # Node.js + Express.js backend
│   ├── config/             # Environment configuration
│   ├── controllers/        # GitHub, Projects, Contact controllers
│   ├── middleware/         # Rate limiting
│   ├── routes/             # /api/* routes
│   ├── services/           # GitHub API caching & Nodemailer service
│   └── server.js
└── package.json            # Root scripts (dev, build, start)
```

## Local Setup

1. **Install dependencies** (root, server, and client):
   ```bash
   npm install
   npm run install:all
   ```

2. **Configure environment variables**:
   Copy `server/.env.example` to `server/.env` and update SMTP credentials if you want live email delivery:
   ```bash
   cp server/.env.example server/.env
   ```

3. **Run in development mode** (starts Express on `:5000` and Vite on `:5173`):
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   NODE_ENV=production npm start
   ```

## API Endpoints

- `GET /api/health` — Server health check
- `GET /api/github/profile` — Cached GitHub user profile (`hegde0834`)
- `GET /api/github/repositories` — Cached public repositories & language stats
- `GET /api/projects` — Curated featured projects enriched with live GitHub metadata
- `POST /api/contact` — Validated, rate-limited contact form endpoint
