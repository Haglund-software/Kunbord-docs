import type { Locale } from './i18n.ts';

/** The links in the footer. Change these to your own. The texts are in `ui.ts`. */
export const maintainer = { name: 'Haglund Software', href: 'https://www.haglundsoftware.no' };
/**
 * The business details in the footer. Norwegian law asks for them on a business's website:
 * enhetsregisterloven § 7-2 (name and organisation number) and ehandelsloven § 8 (address, email,
 * register and VAT status). The privacy pages, `content/<language>/privacy.mdx`, repeat them, so
 * change them there too.
 */
export const company = {
	orgNumber: '937 564 910',
	/** The public register the business is in, and its entry there. */
	register: 'Enhetsregisteret',
	registerHref: {
		en: 'https://virksomhet.brreg.no/en/oppslag/enheter/937564910',
		no: 'https://virksomhet.brreg.no/nb/oppslag/enheter/937564910'
	} satisfies Record<Locale, string>,
	address: 'Bølerlia 22, 0691 Oslo',
	email: 'support@kunbord.com'
};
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

/** The privacy page, `content/<language>/privacy.mdx`. The link gets the language of the page it is on. */
export const privacy = '/privacy';
