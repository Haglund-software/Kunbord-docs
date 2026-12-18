# Kunsvelte-docs

A starter for documentation sites, built with SvelteKit 3. Write pages in Markdown, and your folders become the menu in the sidebar. It supports several languages, and light and dark mode.

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/kunsvelte-template)

**[See the live demo](https://kunsvelte-docs-production.up.railway.app)**

## Get started

You need [Bun](https://bun.sh) 1.4.5 or later. Node.js works too, with `npm` in place of `bun`.

1. Select **Use this template** at the top of this page, and create your own repository.
2. Clone it, and open its folder in a terminal.
3. Install the packages:

   ```sh
   bun install
   ```

4. Start the site, and open [localhost:5173](http://localhost:5173):

   ```sh
   bun run dev
   ```

## Write pages

Every `.mdx` file in `content/` is a page, and its folder decides where it appears in the sidebar.

- [Pages and folders](https://kunsvelte-docs-production.up.railway.app/en/guides/pages-and-folders): add pages, sections, and languages
- [Adding images](https://kunsvelte-docs-production.up.railway.app/en/guides/images): screenshots, captions, and alt text
- [Style guide](https://kunsvelte-docs-production.up.railway.app/en/styleguide): every element and component
- [content/README.md](content/README.md): the full reference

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

The [Railway template](https://railway.com/deploy/kunsvelte-template) puts the site online without any settings. Turn it into a [Railway Website](https://docs.railway.com/websites) afterwards, and hosting is free. The site is plain HTML files, so it also runs on any other static host. See the [deployment guide](https://kunsvelte-docs-production.up.railway.app/en/deployment).

## License

[MIT](LICENSE)
