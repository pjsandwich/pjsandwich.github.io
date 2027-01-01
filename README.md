# Patrick Prioletti

Personal portfolio for Patrick Prioletti, Senior Software Engineer.

Built with [Astro](https://astro.build), Tailwind CSS, and MDX. The site is a static build and can be hosted on any static host.

## Develop

```bash
npm install
npm run dev
```

## Check and build

```bash
npx astro check
npm run build
npm run preview
```

## Content

Featured work and research live in `src/content/work/` as an Astro content collection. Add a new `.mdx` file there to publish another case study without changing the page layout.

The résumé PDF is served from `public/Patrick_Prioletti_Resume.pdf`.

## GitHub Pages

Deployment uses Astro's official GitHub Action. After the repository is public and named `pjsandwich.github.io`, set **Settings → Pages → Source** to **GitHub Actions**. Pushes to `main` and manual `workflow_dispatch` runs publish the site.

Until a custom domain is chosen, the site lives at [https://pjsandwich.github.io/](https://pjsandwich.github.io/). The canonical host lives in one file, `site.config.mjs`:

```js
export const siteConfig = {
  site: 'https://pjsandwich.github.io',
};
```

Internal links, assets, case-study routes, the résumé PDF, and the command menu are rooted at `/` through `src/lib/paths.ts`, which reads Astro's configured base. No `base` path is set, so the user site is served from the domain root.

To switch to a custom domain later:

1. Point the domain at GitHub Pages and add `public/CNAME` with the domain name.
2. In `site.config.mjs`, set `site` to `https://your-domain.com`.

No other path changes are required.
