# BU Dining Connect

A browser-only React + TypeScript app built with Vite, React Router DOM, and styled-components. There is no backend, database, API server, or Next.js dependency.

## Run locally

Use Node.js 24 LTS (recommended), or a version supported by the package.json engines field.

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal (normally http://localhost:5173).

```sh
npm run lint
npm run build
npm run preview
```

The build creates a static site in dist. The preview command serves that build locally.

## Project structure

- src/main.tsx: browser entry point
- src/App.tsx: shared navigation and routes
- src/pages: Home, Menu, Vote, and Requests pages
- src/components: reusable cards, navigation, and rating controls
- src/data/menus.ts: sample menu data
- src/index.css: global styles
- public/images: dining hall photos

Dining hall links use routes such as /menu/warren. The /menu route defaults to Marciano. Students select a day and meal, and can rate individual dishes using temporary useState values. Ratings reset when their dish card unmounts or the page reloads; they are not stored or shared. Club Requests is a frontend-only demo: its form adds pending requests to a local list seeded with fictional samples. These requests reset on refresh or when leaving the page and are never sent to staff. Voting includes three dish choices per meal, fictional starting totals, one local selection per meal (changing choices moves that vote), and a rotating deadline notice. Votes reset on refresh or navigation away. The displayed deadline is illustrative and does not automatically close voting.

## Existing teammates: switch to this version

Stop any running Next.js development server with Ctrl+C. Save your work in a commit before switching branches.

```sh
git switch main
git pull --ff-only
npm ci
npm run dev
```

The React version is on main. After updating, create your own feature branch before editing. See CONTRIBUTING.md for the team workflow.

## Static hosting

Publish the dist folder. Configure the host to serve index.html for unknown paths so direct visits to /menu, /vote, and /requests work with browser routing. No credentials or environment variables are required.

## Course review

See COURSE_REVIEW.txt for the lecture references, changes from the supplied version, and requirements the group still needs to finish. Responsibility comments intentionally contain TODOs until each group member claims and builds their own components.
