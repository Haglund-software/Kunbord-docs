# Writing docs

This is the full reference.

Every `.mdx` file under `content/<language>/` is a docs page. The folder structure is the navigation, and each language has its own folder with the same structure.

```text
content/
├── assets/                            ← images shared by every language: ![…](@assets/file.png)
├── en/                                ← English (the default language)
│   ├── index.mdx                      → /en/docs              (home section)
│   ├── styleguide.mdx                 → /en/docs/styleguide   (unlisted, not in the sidebar)
│   ├── privacy.mdx                    → /en/docs/privacy      (unlisted, linked in the footer)
│   ├── self-hosting/                  → "Self-hosting" section
│   │   ├── quick-start.mdx            → /en/docs/self-hosting/quick-start
│   │   └── …
│   ├── connecting-services/           → "Connecting services" section
│   │   ├── connecting-redis.mdx       → /en/docs/connecting-services/connecting-redis
│   │   └── …
│   └── guides/                        → "Guides" section
│       ├── create-account-and-invite-users.mdx → /en/docs/guides/create-account-and-invite-users
│       └── email-notifications.mdx    → /en/docs/guides/email-notifications
└── no/                                ← Norwegian: the same paths
    ├── index.mdx                      → /no/docs
    └── …
```

`/` is the home page, which is in English only. `/en` and `/no` redirect to the docs in that language. The languages are set in `src/lib/i18n.ts`: to add one, create its folder here and add it to `localeNames`.

## Languages

- **Same paths in every language.** `content/no/self-hosting/quick-start.mdx` is the Norwegian version of `content/en/self-hosting/quick-start.mdx`. The language menu switches between them.
- **Every page needs a version in the default language,** which is English. The build fails for a page that exists only in another language.
- **Pages not translated yet still work.** The other languages show the English page, with a "not translated yet" notice at the top and an `en` badge in the sidebar. Search engines are pointed to the original (canonical link and `noindex`).
- **Links don't include the language.** Leave out `/docs` too: write `[Install](/self-hosting/quick-start)`. On a Norwegian page it goes to `/no/docs/self-hosting/quick-start`, on an English page to `/en/docs/self-hosting/quick-start`. A page copied from one language to another keeps working links. Links to files (`/favicon.svg`) and links that already have a language (`/en/…`) are left alone. A link to a page or heading that doesn't exist stops the build.
- **Text outside the pages** (buttons, labels, notices) is in `src/lib/ui.ts`. Section titles are in `src/lib/sections.ts`. Texts missing in a language are shown in English.

## Sections

- Each top-level folder is a section. Its header is not a link.
- Pages directly in `content/<language>/` belong to the **home** section.
- Titles and order come from `src/lib/sections.ts`, with one title per language. A folder not listed there still works: it comes last, with a title made from its name.
- A folder's `index.mdx` is always the first item in that folder. Because the section name is already the header, give it a `sidebarLabel` such as "Overview".
- A sub-folder becomes a small label inside its section, with its own pages underneath.
- Every section starts open. Click a section header to collapse it.

## URLs and order

- **URL** = the language, then `/docs/`, then the file path without `content/<language>/` and without `.mdx`.
- **Sidebar order** inside a section: `index.mdx` first, then lower `order` first, then alphabetical by title.
- **Previous / next** links at the bottom of each page follow the sidebar order.

## Frontmatter

Each page starts with a block like this:

```yaml
---
title: Getting started # required
description: Short summary for search results and link previews, 110 to 155 characters.
sidebarLabel: Start # shorter text for the sidebar (default: title)
order: 1 # default 100
unlisted: false # default false; true hides the page from the sidebar and search engines, but keeps the URL working
noindex: false # default: the same as unlisted; false lets search engines show an unlisted page
toc: true # default true; false hides "On this page"
draft: false # default false; true shows the page in `bun dev` only
---
```

Nothing checks this block, so remember the `title`. Without it, the browser tab only says "Kunbord" and the sidebar shows the file name. The tab and search results add "– Kunbord" to a title that doesn't have the name in it.

## Writing

Use normal Markdown: headings, lists, tables, code blocks, and links. Tailwind's Typography plugin (the `prose` class) styles it. Code blocks have a copy button, and their colors follow the light/dark theme (see `src/routes/code.css`). Keep tables narrow: on a phone, a wide one makes the whole page scroll sideways.

MDX is Markdown with JavaScript expressions. In MDX text, write `{` and `<` as code (`` `{` ``) or inside a code block, otherwise the build reads them as code and can fail.

## Images

Add images with Markdown: `![Alt text](@assets/screenshot.png "Optional caption")`.

- **Where:** `content/assets/` for images every language uses (`@assets/…` works from any page), or a folder next to the page for language-specific screenshots (`./screenshots/…`). Files in `static/` are not optimized.
- **What the build does:** converts each image to AVIF, with WebP and JPEG or PNG as fallbacks, in full and half width. It also sets `width`, `height`, and lazy loading. An animated GIF loses its animation, and SVGs are used as they are.
- **Captions:** the text in quotes after the path becomes the caption. Put an image with a caption on a line of its own.
- **Where it's set up:** `src/components/mdx/ContentImage.svelte` (loading and captions), and `enhancedImages()` in `vite.config.ts` (formats and sizes).

## Markdown, llms.txt and edit links

Every page is also served as Markdown, for AI tools and for readers who want the source. The build writes them as files, so they work on any static host.

| Address                       | What it is                                                          |
| ----------------------------- | ------------------------------------------------------------------- |
| `/en/docs/styleguide.md`      | One page as Markdown: the page's address plus `.md`                 |
| `/en/docs/index.md`           | The start page of a language                                        |
| `/llms.txt`                   | The pages in the default language, by section, linking to their `.md` |
| `/no/llms.txt`                | The same list for another language                                  |
| `/llms-full.txt`              | Every page in the default language, in one file                     |

- **What changes in the Markdown:** the frontmatter is removed, links get the language, and images become their alt text. Components such as `<Steps>` are left as they are. The code is in `src/lib/server/llms.ts`, and the name and summary at the top of `llms.txt` are in `site` there.
- **Full addresses** always use `https://www.kunbord.com`, which is `origin` in `vite.config.ts`. See [Deploy](../README.md#deploy).
- **Edit links:** under each page are **Edit this page on GitHub** and **View as Markdown**. The edit link opens the page's `.mdx` file on GitHub. Set your own repository and branch in `docsRepository` and `docsBranch` in `src/lib/footer.ts`.
- The footer links to the `llms.txt` of the page language.

## Components

These work in every `.mdx` page without an import. The style guide (`/en/docs/styleguide`) shows each one.

| Component                     | Use it for                                  | Example                                                               |
| ----------------------------- | ------------------------------------------- | --------------------------------------------------------------------- |
| `<Callout>`                   | Notes and warnings                          | `<Callout type="warning" title="Back up first">…</Callout>`           |
| `<Tabs>` and `<Tab>`          | The same content in variants (OS, language) | `<Tabs><Tab label="bun">…</Tab><Tab label="npm">…</Tab></Tabs>`       |
| `<Steps>`                     | Numbered instructions                       | Wrap a numbered Markdown list                                         |
| `<CardGrid>` and `<LinkCard>` | Links to other pages, as cards              | `<LinkCard title="Install" href="/self-hosting/quick-start" description="…" />` |
| `<Badge>`                     | Small labels                                | `<Badge type="success">New</Badge>`                                   |

- `Callout` types: `note` (default), `tip`, `warning`, `danger`. The default title is the type's name in the page language.
- `Badge` types: `primary` (default), `accent`, `success`, `danger`, `warning`, `info`, `secondary`. Variants: `subtle` (default), `solid`, `outline`.
- Inside a component, leave a blank line before and after Markdown blocks (lists, code), as in the style guide.
- Don't put `<Tabs>` inside another `<Tabs>`.

To add a component, create it in `src/components/mdx/`, export it from `index.ts`, and add its name to `names` in `auto-import.ts` in the same folder.
