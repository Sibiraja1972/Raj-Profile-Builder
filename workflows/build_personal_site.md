# Workflow: Personal Branding Site

## Objective
Build and maintain a professional personal branding site for Rajasekhar Easwaradas using React + Vite + Tailwind CSS.

## Prerequisites
- Node.js 18+ installed ([nodejs.org](https://nodejs.org))
- npm (comes with Node.js)

## First-Time Setup

```bash
cd "Profile Builder"
npm install
npm run dev
```

The site will be live at `http://localhost:5173`.

## Project Structure

```
src/
  App.jsx                  # Root component — assembles all sections
  index.css                # Tailwind directives + shared component classes
  components/
    Navbar.jsx             # Sticky nav with smooth-scroll links
    Hero.jsx               # Full-viewport hero with name, title, tagline, CTAs
    About.jsx              # Bio + highlight cards
    Skills.jsx             # 4-card skills grid
    Experience.jsx         # Timeline of roles and project highlights
    Contact.jsx            # Contact info + mailto form
    Footer.jsx             # Bottom bar with links
```

## Customisation Guide

### Update your LinkedIn URL
Search for `href="#"` in `Contact.jsx` and `Footer.jsx` and replace `#` with your LinkedIn profile URL.

### Add/edit experience entries
Edit the `entries` array in `Experience.jsx`. Each entry has:
- `type`: `'role'` (navy border) or `'project'` (blue border)
- `period`: date range string
- `title`: role or project name
- `org`: company or client name
- `description`: 1–2 sentence summary
- `tags`: array of skill/topic tags

### Update the bio
Edit the paragraphs in `About.jsx` and the highlight cards (icon, title, desc).

### Change colour palette
Edit `tailwind.config.js` — update `navy` and `accent` values.

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. Deploy this folder to any static host:
- **Netlify**: drag-and-drop `dist/` at netlify.com
- **GitHub Pages**: push `dist/` to a `gh-pages` branch
- **Vercel**: connect the repo and set build command to `npm run build`

## Known Constraints
- The contact form uses `mailto:` — it opens the user's default mail client. No backend or email service needed.
- LinkedIn URL is a `#` placeholder in `Contact.jsx` and `Footer.jsx` until the real URL is provided.
- Experience entries are placeholders for roles prior to 2015 — user should fill with actual history.
