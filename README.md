# E-Commerce Store

A modern e-commerce front end built with **Next.js 15**, **React 19**, **Redux Toolkit**, and **Tailwind CSS**. Browse a product catalog, use cart and favorites (stored in the browser), sign in as a customer or admin, and manage products with admin-only actions.

## Features

- Product grid, detail pages, and category-based recommendations
- Shopping cart and favorites with guest and per-user session storage
- Authentication UI with demo accounts (see login help on the sign-in page)
- Admin role: add / edit / delete products (client-side state and persistence helpers)
- Responsive layout with navbar and Geist fonts

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Headless UI](https://headlessui.com/), [Heroicons](https://heroicons.com/), [Lucide](https://lucide.dev/)

## Prerequisites

- Node.js **18.18+** (see `engines` in `package.json`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment (optional)

For correct canonical and Open Graph URLs in production, copy `.env.example` to `.env.local` and set your public URL:

```bash
cp .env.example .env.local
# Edit NEXT_PUBLIC_SITE_URL to https://your-domain.com
```

On [Vercel](https://vercel.com/), `VERCEL_URL` is set automatically; you can still set `NEXT_PUBLIC_SITE_URL` to your primary custom domain.

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Development server       |
| `npm run build` | Production build       |
| `npm run start` | Run production server    |
| `npm run lint`  | ESLint                   |

## Deployment

### Vercel (recommended)

1. Push this repository to GitHub (or any supported Git provider).
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js**; build command `npm run build`; output is handled automatically.
4. Add `NEXT_PUBLIC_SITE_URL` in **Project → Settings → Environment Variables** if you use a custom domain.

### Other hosts

Run `npm run build` then `npm run start` on any platform that supports Node.js 18+ and Next.js (Docker, VPS, etc.). For Docker-style workflows you can extend the setup with Next’s [standalone output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) if needed.

## Project structure (high level)

- `src/app/` — App Router pages (home, cart, favorites, product details, login, sign-up, add product)
- `src/components/` — UI components (cards, navbar, checkout summary, etc.)
- `src/data/` — Redux store, slices, and seed JSON data
- `public/` — Static product images

## Repository metadata

If you fork or rename the GitHub repository, update the `repository.url` field in `package.json` so it matches your repo URL.

## License

`UNLICENSED` — private project; adjust `license` in `package.json` if you publish under an open-source license.
