/** The links in the footer. Change these to your own. The texts are in `ui.ts`. */
export const maintainer = { name: 'Haglund Software', href: 'https://www.haglundsoftware.no' };
/** Kunbord itself, not the code of this site. */
export const repository = 'https://github.com/Haglund-software/Kunbord-open';
export const license = `${repository}/blob/HEAD/LICENSE`;
/** The hosted app, linked from the bar above every page. */
export const cloudApp = 'https://cloud.kunbord.com';

/** The code of this site, for the "Edit this page" link under each page. */
export const docsRepository = 'https://github.com/Haglund-software/Kunbord-docs';
export const docsBranch = 'main';
/** `/content/en/self-hosting/quick-start.mdx` becomes the page that edits it on GitHub. */
export const editHref = (file: string) => `${docsRepository}/edit/${docsBranch}${file}`;

/** The privacy notice's address, set with `VITE_PRIVACY_URL` at build time. No variable, no link. */
export const privacy = import.meta.env.VITE_PRIVACY_URL;
