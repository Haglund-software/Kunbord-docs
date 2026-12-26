# Kunbord docs

The documentation site for [Kunbord](https://github.com/Haglund-software/Kunbord-open), encrypted, self-hosted kanban boards for you and your team. It covers running Kunbord on your own server and connecting other services to it. The site also has Kunbord's home page, at `/`.

To run Kunbord itself, read the [quick start](content/en/self-hosting/quick-start.mdx). The rest of this page is about the site.

## Run the site

The site is built with SvelteKit 3, and its pages are written in Markdown, in English and Norwegian. You need [Bun](https://bun.sh) 1.4.5 or later. Node.js works too, with `npm` in place of `bun`.

1. Clone this repository, and open its folder in a terminal.
2. Install the packages:

   ```sh
   bun install
   ```

3. Start the site, and open [localhost:5173](http://localhost:5173):

   ```sh
   bun run dev
   ```

## Write pages

Every `.mdx` file in `content/` is a docs page, and its folder decides where it appears in the sidebar.

- [content/README.md](content/README.md): pages, sections, languages, images and components
- [Style guide](content/en/styleguide.mdx): every element and component. While the site runs, see it at `/en/docs/styleguide`.

## Where things are

| To change              | Edit                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| The home page          | `src/components/HomePage.svelte`                                 |
| The home page texts    | `src/lib/translations/english.ts`                                |
| The search engine tags | `src/components/Seo.svelte`                                      |
| The docs start page    | `content/en/index.mdx` and `content/no/index.mdx`                |
| The sidebar sections   | `src/lib/sections.ts`                                            |
| The languages          | `src/lib/i18n.ts`                                                |
| The buttons and labels | `src/lib/ui.ts`                                                  |
| The footer and its business details | `src/lib/footer.ts`                                 |
| The privacy page       | `content/en/privacy.mdx` and `content/no/privacy.mdx`            |
| The colors             | `src/routes/layout.css`                                          |

## Commands

| Command           | What it does                             |
| ----------------- | ---------------------------------------- |
| `bun run dev`     | Runs the site while you work             |
| `bun run build`   | Builds the finished site in `build/`     |
| `bun run preview` | Shows the finished site on your computer |
| `bun run check`   | Finds type errors and unused CSS         |
| `bun run lint`    | Finds likely bugs in the code            |
| `bun run format`  | Formats the code                         |

## Deploy

`bun run build` makes plain HTML files in `build/`, so the site runs on any static host. This variable is read during the build:

| Variable                | What it does                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `RAILWAY_PUBLIC_DOMAIN` | The site's domain, without `https://`, for the full addresses in canonical links, link previews, `llms.txt` and `sitemap.xml`. Railway sets it itself. Without it, or with a domain Railway generated (`*.up.railway.app`), the addresses use `www.kunbord.com`. |

## License

This site is under the [MIT license](LICENSE), except for:

- **The Kunbord logo:** the `logo-*.svg` and `docs-*.svg` files in `src/lib/marketing-assets/`, and the icons in `static/`. It is part of [Kunbord](https://github.com/Haglund-software/Kunbord-open), and under the same license: [AGPL v3 or later](https://github.com/Haglund-software/Kunbord-open/blob/HEAD/LICENSE).
- **The portraits of Vegard Haglund** in `src/lib/marketing-assets/`. All rights reserved.
- **The Sora font** in `src/lib/assets/`. It is under the [SIL Open Font License](src/lib/assets/Sora-OFL.txt), which must stay with the font file.

Kunbord itself is under [AGPL v3 or later](https://github.com/Haglund-software/Kunbord-open/blob/HEAD/LICENSE).
