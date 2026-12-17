# kubemg.github.io

The project site for [kubemg](https://github.com/kubemg/kubemg), served from <https://kubemg.github.io>.

It is a static [Astro](https://astro.build) site. The manual lives elsewhere, at
<https://kubemg.readthedocs.io>.

## Work on it

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # type-check, then build into dist/
```

## Where things are

| To change | Edit |
|---|---|
| The five area pages and their sections on the home page | `src/data/areas.ts` |
| "New in 0.18" on the home page | `src/data/release.ts` |
| Links to the manual and to GitHub | `src/data/site.ts` |
| The home page | `src/pages/index.astro` |
| The "Follow a call" demo | `src/components/CallTrace.astro` |
| The install commands | `src/components/Install.astro` |
| Console screenshots | `src/assets/screens/`, each as `<name>-light.png` and `<name>-dark.png` |
| The drawings | `src/components/art/` |
| The link preview image | `public/og.png` (1200 × 630) |

The drawings are SVG built from one shape, the hexagon of the kubemg mark. `Hex.astro` draws it with
thickness, and `Keeper.astro` is the mark as a character. To add a scene, put a `Keeper` and some
`Hex` tokens in a `Stage`.

Every scene moves, and all of the movement is in `src/styles/art.css`. Draw the scene so that it is
complete standing still, then move parts of it from there: that still picture is what people see when
they ask for reduced motion or press the pause button in the header.

The screenshots are the real console with made-up data. No real cluster, person or address belongs in
one.

## Publishing

A push to `main` builds and deploys the site through `.github/workflows/deploy.yml`. The repository
has to be called `kubemg.github.io`, and **Settings → Pages → Source** has to be **GitHub Actions**.

For a custom domain, add `public/CNAME` and change `site` in `astro.config.mjs` and the address in
`public/robots.txt`.
