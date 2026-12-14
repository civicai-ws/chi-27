# Designing Civic AI Together

Website for the CHI 2027 workshop, to be served at
<https://civicai-ws.github.io/chi-27/>.

## Run locally

Needs Node.js 22 or newer and pnpm.

```bash
pnpm install
pnpm dev          # http://localhost:4321/chi-27/
pnpm build        # type-check, build and minify into dist/
pnpm test:smoke   # check pages and internal links
```

## Edit

- Dates, title and contact email: `src/data.ts`
- Page text: `src/pages/`
- Organizers and bios: `src/pages/organizers.astro`
- Home page sections: `src/pages/index.astro`
- Header and footer: `src/components/sections/navbar&footer/`
- Hero graphic: `src/components/sections/landing/HeroArt.astro`

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repository
settings, set Pages → Source to "GitHub Actions" first.

Built from [ScrewFast](https://github.com/mearashadowfax/ScrewFast) (MIT, see
`LICENSE`).
