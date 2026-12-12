# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
# Orbitlee

## Website media

Portfolio categories and their assets are defined in `src/lib/media.ts`, using the
`AI Videos`, `Shoot Edits`, `Graphics`, and `Examplaries` folders in `public/`.
Client logos use `Brands Logo Worked With`; mascot poses use `Ofbitlee Mascot`.
Keep sample creative in Exemplaries, separate from the client logo list.

Public videos are browser-compatible H.264/AAC MP4s with fast-start metadata and
JPG posters. The original video uploads are preserved locally in
`.media-originals/`, which is excluded from Git and the website build. Mascots use
smaller WebP copies of the supplied PNGs.

## Runway Lab (internal)

`/lab/generate` is an internal, unlinked page for generating images/video with the
[Runway Dev API](https://docs.dev.runwayml.com) via the official `@runwayml/sdk`. It posts to
`src/pages/api/runway/generate.ts`, the only route in this project rendered on-demand
(`export const prerender = false`) — everything else still builds fully static.

Setup: copy `.env.example` to `.env` and set `RUNWAYML_API_SECRET` from the
[Developer Portal](https://dev.runwayml.com).

**Deployment note:** the site is built for Vercel via `@astrojs/vercel`. Pages stay static; `/api/runway/generate` is the only on-demand route. Do not point Vercel at `dist/client` as a static folder.
