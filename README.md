# Abdul Jamal PA

React, TypeScript and Vite portfolio, styled with Tailwind CSS and custom CSS. GSAP and ScrollTrigger drive the showcase and scroll effects. Lenis handles smooth scrolling. The menu loads Framer Motion on demand.

## Local development

Use Node.js 22 and npm in this folder.

```sh
npm ci
npm run dev
```

From the parent workspace, use `npm --prefix abdul-jamal-portfolio run dev` once dependencies are installed.

## Build and deploy

```sh
npm run typecheck
npm run build
npm run preview
```

The build checks types, compiles the app and pre-renders the home page into `dist/index.html`. Deploy the complete `dist` folder to the root of a static host. Cloudflare Pages, Netlify and Vercel can all use `npm run build` and `dist`. When importing the parent workspace, select `abdul-jamal-portfolio` as the project root. Set `VITE_SITE_URL` to your absolute production origin before building to point the Open Graph image at a different host.

Case studies use `#work/<slug>` so direct links work without server rewrites. No backend, secrets or API keys are required.

## Content

- Update contact details in `src/data/personal.ts`. Add a real PDF to `public` and set `person.resume` to its root-relative path to show a download.
- Edit project information in `src/data/projects.ts`. Set the optional `github` and `demo` fields only for verified project URLs. The technical scope describes the supplied functionality. Specific project libraries and providers were not supplied.
- Both project previews are conceptual. Replace `src/components/ui/ProjectVisual.tsx` and its captions when approved screenshots are available.
- Edit technology labels and training topics in `src/data/skills.ts`. Article ideas stay unpublished until their text is available.
- Image files are in `public/images`. See [artwork notes](docs/artwork.md) for provenance and prompts.

## Browser checks

Check the full-screen menu using Tab, Enter and Escape. Follow both case-study links, refresh a detail page and use browser Back. Verify the expertise disclosures, biography toggle, pause control, and email and telephone links. Check the showcase at narrow and wide widths, then enable reduced motion to verify the static layout.
