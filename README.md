# Grace Love International Ministries

The official website for Grace Love International Ministries (GLIM), also known as GLIM City Cameroon. The site helps visitors discover the ministry, plan a Sunday visit, watch GLIM.TV, learn about the church's ministries, connect with the team, and take their next step in faith.

## Live website

<https://solomonskywalker.github.io/glim-website/>

The production site is published from the `main` branch through GitHub Actions and hosted on GitHub Pages.

## What the website includes

- A welcoming home page with service details, worship imagery, leadership information, and clear calls to action.
- About, Visit, Sermons, Events, Get Involved, Give, and Contact pages.
- Ministry pages with focused content, photography, links, and next steps.
- Direct links to directions, WhatsApp, YouTube, Instagram, TikTok, and phone contact.
- Responsive layouts for desktop, tablet, and mobile screens.
- Accessible keyboard focus states, reduced-motion support, descriptive image alt text, and responsive navigation.
- Subtle scroll-reveal transitions, section fades, staggered cards, image reveals, and hover states that preserve the calm visual character of the ministry.

## Technology

- React 19
- React Router
- Vite
- Modern CSS with responsive layouts and motion preferences
- GitHub Pages
- GitHub Actions

## Run locally

### Requirements

- Node.js 20 or newer
- npm

### Install and start

```bash
npm install
npm run dev
```

Vite will print the local development URL, normally <http://localhost:5173>.

### Verify a production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`. `npm run preview` serves that bundle locally so the deployed version can be checked before publishing.

### Run lint checks

```bash
npm run lint
```

## Project structure

```text
src/
├── assets/       Ministry photography and other media
├── components/   Shared navigation, footer, media, reveal, and page components
├── pages/        Route-level pages and page-specific styles
├── App.jsx       Router and shared site chrome
└── main.jsx      React entry point
```

Useful content files:

- `src/pages/` contains the main page copy and page composition.
- `src/components/ministryDetails.js` contains shared ministry details and links.
- `src/components/ministryPhotos.js` maps ministry pages to their imagery.
- `src/assets/` contains the images used throughout the site.
- `src/components/Reveal.jsx` controls the one-time scroll-reveal behavior used for sections.

## Motion and accessibility

Motion is intentionally restrained: sections reveal as visitors scroll, cards lift slightly on hover, and imagery has a gentle zoom or fade. The `Reveal` component uses `IntersectionObserver` so content animates when it enters the viewport instead of animating only on initial page load.

Visitors who enable `prefers-reduced-motion` receive the same content without movement-heavy transitions. Motion should support the content, never compete with it.

## Deployment

The workflow in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) runs on pushes to `main`. It installs dependencies, builds the Vite project, and publishes `dist/` to GitHub Pages.

For a repository's first publication, GitHub Pages must use **Settings → Pages → Source: GitHub Actions**. The workflow also configures Pages when it runs.

Because the repository is served from `/glim-website/`, Vite uses the repository path as its production base and React Router receives the same basename. Local development continues to use `/`.

## Updating the site

1. Make the content or styling change in `src/`.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Review the relevant routes at desktop and mobile widths.
5. Commit and push to `main` to publish through GitHub Actions.

Keep the visual system consistent: deep green, cream, gold accents, generous spacing, clear typography, and photography that feels authentic to the ministry.

## Ownership

This website and its content are maintained for Grace Love International Ministries. Written content, branding, photography, and ministry information should not be reused without permission.
