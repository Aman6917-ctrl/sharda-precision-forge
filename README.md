# Sharda Engineering Works

Website for Sharda Engineering Works — engineers, contractors & manufacturers.
Job-work machining and fabrication at P-14/4, M.I.D.C., Nagpur 440028.

Pages: Home, About, Services, Machines, Contact.

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS
- React Router for pages, react-helmet-async for page titles and meta tags

## Running locally

Needs Node.js 18 or newer.

```sh
npm install
npm run dev      # http://localhost:8080
```

Other scripts:

```sh
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run lint
```

## Editing content

All business details — phone, address, founder, services, machine list, process steps —
live in one file: [`src/data/site.ts`](src/data/site.ts). Change them there and every page updates.

Photos are in `src/assets/`. To use real workshop photos, replace the files keeping the same names.

## Deploying

`npm run build` produces a static site in `dist/`. Every page is served by `index.html`, so the host
must send unknown paths to it:

- **Netlify** — handled by `public/_redirects`
- **Vercel** — handled by `vercel.json`
- **Other hosts** — add a rewrite of all paths to `/index.html`
