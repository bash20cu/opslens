# OpsLens

OpsLens is a lightweight client-side dashboard built with Astro, React islands, TypeScript, and Tailwind CSS.

Upload a `.csv`, `.xlsx`, or `.xls` file and instantly explore:

- a data preview table
- KPI cards
- basic charts
- a simple column summary

Everything runs in the browser. There is no backend, database, or authentication layer.

## Tech Stack

- Astro
- TypeScript
- Tailwind CSS
- React
- Papa Parse
- xlsx
- Recharts

## Features

- Upload CSV and Excel files
- Parse files fully client-side
- Preview the first 10 rows
- Compute key metrics:
  - total rows
  - total columns
  - missing values
  - numeric columns detected
- Detect basic column types:
  - numeric
  - categorical
  - text
- Render:
  - one bar chart
  - one pie chart when categorical data is available
- Support multiple UI languages:
  - English
  - Spanish
  - Portuguese

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

## Deploy

This project is ready to deploy as a static site on Netlify.

Build command:

```bash
npm run build
```

Publish directory:

```bash
dist
```
