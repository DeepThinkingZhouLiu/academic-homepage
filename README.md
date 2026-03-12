# Academic Homepage

An Apple-inspired academic homepage template built with React, Vite, and a glassmorphism visual system. It is set up for GitHub Pages deployment.

## Quick Start

```bash
npm install
npm run dev
```

## What To Edit

Update your profile, research areas, papers, projects, and timeline in `src/siteContent.ts`.

If you want your CV button to work, place your CV PDF into `public/` and change the `cv` link in `src/siteContent.ts`.

## Build

```bash
npm run build
```

## Deploy To GitHub Pages

1. Create a new GitHub repository and push this project to the `main` branch.
2. In GitHub repository settings, open `Pages`.
3. Set `Source` to `GitHub Actions`.
4. Push changes to `main`. The included workflow at `.github/workflows/deploy.yml` will build and deploy automatically.

## Notes

- The Vite `base` path is derived automatically from `GITHUB_REPOSITORY` during GitHub Actions builds.
- Local development still uses `/`, so you do not need to change anything for preview.
