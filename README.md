# Scarlett Rocha — Portfolio

A clean, minimal personal portfolio website built with React + Vite, showcasing work as a website designer.

## Tech Stack

- **React 18** + **Vite** — UI & build tooling
- **React Router v6** — client-side routing (SPA)
- **Framer Motion** — page transitions & scroll animations
- **CSS Modules** — scoped, component-level styling
- **Google Fonts** — Cormorant Garamond (display) + DM Sans (body)

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, skills marquee, selected work preview |
| About | `/about` | Bio, skills by category, experience timeline |
| Projects | `/projects` | Filterable project grid with tags & links |
| Contact | `/contact` | Contact info + validated form |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Build for production
npm run build
```

## Deployment

**Netlify** (recommended): Connect your GitHub repo, set build command `npm run build`, publish directory `dist`. Auto-deploys on push.

**Vercel**: `npx vercel` from the project root.

**GitHub Pages**: Set `base: '/repo-name/'` in `vite.config.js`, build, then push `dist/` to the `gh-pages` branch.

## Customizing Your Content

- **Photo**: In `Home.jsx`, replace the placeholder div with `<img src="/your-photo.jpg" alt="Scarlett Rocha" />`
- **Bio & skills**: Edit `About.jsx` — update paragraphs, the `skills` array, and the timeline array
- **Projects**: Edit the `projects` array in `Projects.jsx` with real titles, images, and links
- **Social links & email**: Search for `your@email.com` and `your-handle` throughout the codebase
- **Colors**: All colors are CSS variables in `index.css` — change once, updates everywhere

## Project Structure

```
src/
├── components/      Navbar, Footer
├── pages/           Home, About, Projects, Contact
├── App.jsx          Router + page transitions
├── main.jsx         Entry point
└── index.css        Global styles & CSS variables
```
