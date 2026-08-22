# CampingLists.com

A research-led camping planning platform built with Astro 7 and Tailwind CSS 4.

## Product direction

**Pack for this trip. Not every trip.**

The core product is an explainable, reusable camping checklist spanning five stages:

1. Plan
2. Pack
3. At camp
4. Pack up
5. Reset

It personalizes 110 structured gear and task records by camping style, group, duration, children, dogs, cooking, weather, amenities and activities.

## Run locally

Node 22.12+ is required (`.nvmrc` is included).

```bash
nvm use
npm install
npm run dev
```

Production check and build:

```bash
npm run build
```

## Main routes

- `/build/` — interactive checklist builder
- `/checklists/` — eight differentiated templates
- `/tools/water-planner/`
- `/tools/fuel-calculator/`
- `/tools/meal-planner/`
- `/gear-library/`
- `/guides/` — five cornerstone guides
- `/methodology/`
- `/safety/`

## Features

- add, remove, check, assign and change quantity
- local browser saving, without an account
- shareable list snapshots encoded in the URL
- CSV export and all-stage print layout
- after-trip missed, unused, repair and restock notes
- responsive AVIF/WebP imagery
- canonical metadata, social cards and JSON-LD
- XML sitemap, robots.txt and historical URL redirects
- semantic, keyboard-friendly, responsive UI

## Deployment

The site builds to `dist/` as static assets. Configure the hosting platform to:

- use Node 22.12+
- run `npm run build`
- publish `dist/`
- force HTTPS and one canonical hostname
- honor `public/_redirects`, or translate it into the host's redirect syntax
- retain the security and cache headers in `public/_headers` where supported

## Research

The live-site audit, archive review, problem research, competitor analysis, SEO architecture, business model and roadmap are in:

`research/STRATEGY-AUDIT.md`

Archived samples of the former site are in `research/archive/`.
