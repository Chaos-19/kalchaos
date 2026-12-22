# Kalkidan Getachew: portfolio

A casting call for a full-stack engineer. Next.js 15, TypeScript, no UI framework.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Structure

- `app/page.tsx`: the whole page (hero, cast, credits, skills, contact)
- `app/contact-form.tsx`: client-side contact form, opens the visitor's mail app
- `app/globals.css`: design and styles
- `lib/projects.ts`: projects, credits and skills as data
- `public/play/`: real Universal Cast screenshots from Google Play

## Deploy

Any Next.js host works, Vercel is the simplest:

```bash
npx vercel --prod
```
