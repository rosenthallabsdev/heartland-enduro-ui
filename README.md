# Heartland Enduro Series

A responsive React and TypeScript website for a fictional mountain bike enduro series.

## Pages

- **Home** - season overview, next race, and registration call-to-action
- **Schedule** - 2026 race calendar and series pass information
- **Registration** - accessible demo registration form with confirmation state
- **Results & standings** - tabbed sample race results and season standings
- **Rules & categories** - category descriptions and expandable race rules
- **About & sponsors** - series story, values, and partner list

## Stack

- React 19 with TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Lucide icons
- Vitest with Testing Library

## Development

```bash
npm install
npm run dev
```

The development server uses Vite's default local URL.

## Validation

```bash
npm run test
npm run build
npm run lint
```

## Theme behavior

The light/dark theme is stored in `localStorage` under `heartland-theme`. On first
visit, the app uses the operating-system color preference. The theme control is
available in the header on every page.

## Race schedule data

The schedule, registration form, and featured next race load from
`http://127.0.0.1:8787/api/races`. Start the API service locally to populate
these sections.

## Waiver data

The registration form loads the adult and minor waiver text from
`/api/waivers/adult-v1` and `/api/waivers/minor-v1`. The form does not use a
hard-coded waiver fallback when either endpoint is unavailable.

## Project structure

```text
src/
  components/       Shared layout and page header
  pages/            Route-level page components
  data.ts           Demo schedule, results, categories, and sponsors
  test/setup.ts     Vitest browser API setup
  App.tsx           Route definitions
  index.css         Tailwind and global styles
```

## Demo data

The registration form validates the browser form, shows a confirmation state,
and stores no personal information. Waiver text is loaded from the API, while
the registration itself has no backend submission. Race results and standings
are sample data for website demonstration.

## Documentation

The page is a single-page application. React Router maps routes to page
components inside the shared `Layout`. The layout owns the theme state and
responsive navigation. Tailwind utility classes provide all page styling,
including dark-mode variants.
