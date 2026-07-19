# Azer Rafiyev — Portfolio

Personal portfolio of **Azer Rafiyev**, a Full-Stack Developer from Azerbaijan.
Built with **Next.js (App Router)** and React.

## Features

- ⚡ Next.js 15 + React 19 (App Router, component-based)
- 🌗 Light / Dark mode toggle (in the navbar) — remembers your choice and respects your system theme
- 📱 Fully responsive (mobile, tablet, desktop)
- 🧩 Sections: About, Resume, Portfolio, Contact
- 💼 Dedicated experience & project entries for **Neysoft** (ERP system) and **GreenProject** (corporate website)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:3000
npm run build    # production build
npm run start    # run the production build
```

## Project structure

```
app/
  layout.jsx      # root layout, fonts, ionicons, theme init script
  page.jsx        # home page
  globals.css     # all styles + light/dark theme variables
components/
  PortfolioApp.jsx  # page/tab orchestration
  Sidebar.jsx       # profile card + contacts + socials
  Navbar.jsx        # navigation + theme toggle
  ThemeToggle.jsx   # light/dark switch
  About.jsx / Resume.jsx / Portfolio.jsx / Contact.jsx
lib/
  data.js         # all content (profile, skills, experience, projects…)
public/           # project images and SVG placeholders
```

## Editing content

Almost everything is data-driven — update `lib/data.js` to change your bio,
skills, experience, education, languages, or projects. No component edits needed.

## Deploy

Deploys to [Vercel](https://vercel.com) out of the box: import the repo and
Vercel auto-detects Next.js.
