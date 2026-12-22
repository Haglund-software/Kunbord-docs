/**
 * The languages, by their folder name in `content/`, with each one's name in that language.
 * The texts outside the pages are in `ui.ts`, and the section titles in `sections.ts`.
 */
export const localeNames = { en: 'English', no: 'Norsk' };
export type Locale = keyof typeof localeNames;
export const locales = Object.keys(localeNames) as Locale[];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}

/** `/self-hosting` becomes `/no/docs/self-hosting`. Other URLs, files and already localized links are left alone. */
export function docsHref(href: string, locale: string | undefined): string {
	if (!href.startsWith('/') || href.startsWith('//')) return href;

	const end = href.search(/[?#]/);
	const path = end < 0 ? href : href.slice(0, end);
	const suffix = end < 0 ? '' : href.slice(end);
	if (isLocale(path.split('/')[1]) || /\.[^/]+$/.test(path)) return href;

	const prefix = `/${isLocale(locale) ? locale : defaultLocale}/docs`;
	return `${prefix}${path === '/' ? '' : path}${suffix}`;
}

/** The localStorage key for the language the reader picked, saved by the language menu. */
export const localeKey = 'locale';
