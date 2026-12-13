# walshcodes.github.io

Luke Walsh's portfolio, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Common edits

| To change… | Edit |
| --- | --- |
| Email, LinkedIn, GitHub links | `src/site.ts` |
| Résumé | Put the PDF at `public/Luke-Walsh-Resume.pdf`. The résumé buttons appear automatically once it exists. |
| A project's card or field notes | `src/content/projects/<name>.md` |
| Add a project | Copy one of those files, change the front matter (`order` sets its marker number), write the notes. A 4th project also needs a point on the trail in `src/components/TrailMap.astro`. |
| Hide a project without deleting it | Add `draft: true` to its front matter |
| The TidyReply demo | `public/demos/tidyreply/index.html` (one self-contained file) |
| Custom domain | Set `site` in `astro.config.mjs`, then add the domain under **Settings → Pages** (a `CNAME` file is ignored with Actions deploys) |

## One-time setup

In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
