# Liam Webb — Personal Portfolio

A minimal, responsive personal portfolio built with React, TypeScript, Vite, and Tailwind CSS. It presents my experience, education, projects, and contact details, with a light/dark theme toggle and Vercel Analytics + Speed Insights.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for development and builds
- **Tailwind CSS** for styling
- **Radix UI** primitives (accordion, separator, slot) and **lucide-react** icons
- **Vercel Analytics** and **Speed Insights**

## Getting started

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` with hot module replacement.

## Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Start the Vite dev server                    |
| `npm run build`   | Type-check and build for production (`dist`) |
| `npm run preview` | Preview the production build locally         |
| `npm run lint`    | Run ESLint                                   |

## Project structure

```
public/                 Static assets (logos, profile photo, favicon)
src/
  App.tsx               Page layout and section order
  main.tsx              React entry point
  index.css             Tailwind layers and global styles
  data/content.ts       All editable content (experience, education, projects, socials, email)
  components/
    site-header.tsx     Name, role, profile photo, theme toggle
    experience.tsx      Experience section
    education.tsx       Education section
    projects.tsx        Projects section
    about.tsx           About section
    contact.tsx         Contact links
    site-footer.tsx     Footer
    theme-toggle.tsx    Light/dark mode switch
    ui/                 Reusable UI primitives (button, badge, accordion, separator)
  lib/utils.ts          `cn` class-name helper
```

## Editing content

Almost everything displayed on the site lives in [`src/data/content.ts`](src/data/content.ts):

- `experience` — roles and internships
- `education` — schools and degrees
- `projects` — personal/professional projects
- `socials` — GitHub, LinkedIn, etc.
- `email` — contact address

Each entry supports `title`, `meta`, `description`, an optional `logo`, an optional `href`, and optional `reportLabel` / `reportHref` for linked reports.

To add a project, append an object to the `projects` array:

```ts
export const projects: Project[] = [
  // ...
  {
    title: 'My Project',
    meta: '2026',
    href: 'https://github.com/liamwebb0/my-project',
    logo: '/my-logo.svg',
    description: 'A short description of what it does and what I learned.',
  },
];
```

Put any images or logos in `public/` and reference them with a root-relative path such as `/my-logo.svg`.

## Theme

The site follows the OS colour scheme by default and remembers the user's choice in `localStorage` under the `theme` key. The inline script in `index.html` applies the theme before React loads to avoid a flash of the wrong colours. Users can switch themes with the button in the header.

## Deployment

The site is set up for [Vercel](https://vercel.com/). Import the repository, keep the default Vite settings (`npm run build`, output directory `dist`), and deploy. Analytics and Speed Insights are already wired up in `App.tsx`.

The production build can also be hosted anywhere that serves static files:

```bash
npm run build
# serve the contents of dist/
```
