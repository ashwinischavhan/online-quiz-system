---
name: Frontend (Next.js on Vercel)
description: How to work with the Next.js frontend for the Online Quiz System
---

# Frontend — Next.js on Vercel

## Overview
The frontend is a **Next.js** application deployed to **Vercel**. It uses **plain HTML/CSS** wherever possible to keep things simple and lightweight, leveraging Next.js primarily for routing, SSR, and API integration.

## Folder Structure
```
frontend/
├── public/                 # Static assets (images, icons)
├── src/
│   ├── app/                # Next.js App Router pages
│   │   ├── layout.js       # Root layout
│   │   ├── page.js         # Home page
│   │   ├── globals.css     # Global styles
│   │   └── [route]/        # Route-specific pages
│   ├── components/         # Reusable UI components
│   └── styles/             # Additional CSS files
├── package.json
├── next.config.js
└── README.md
```

## Key Conventions
1. **HTML/CSS first**: Use plain HTML elements and vanilla CSS for styling. Avoid CSS frameworks unless absolutely necessary.
2. **CSS Modules**: Use `.module.css` files for component-scoped styles.
3. **Global styles**: Put global/reset styles in `globals.css`.
4. **Components**: Keep components small and focused. Use HTML/CSS, add JS only when interactivity is needed.
5. **API calls**: Use `fetch()` to call the FastAPI backend. Store the backend URL in environment variables (`NEXT_PUBLIC_API_URL`).

## Vercel Deployment
- Connect the GitHub repo to Vercel.
- Set the **root directory** to `frontend/`.
- Environment variables: `NEXT_PUBLIC_API_URL` pointing to the Render backend URL.
- Vercel auto-detects Next.js and handles build/deploy.

## Workflow
1. Initialize Next.js project in `frontend/`
2. Set up global styles and layout
3. Build pages using HTML/CSS components
4. Connect to backend API endpoints
5. Test locally with `npm run dev`
6. Deploy to Vercel
