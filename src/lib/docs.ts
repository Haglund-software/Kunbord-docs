import { defaultLocale, type Locale } from './i18n.ts';
import { sections } from './sections.ts';

export interface Metadata {
	title?: string;
	description?: string;
	sidebarLabel?: string;
	order?: number;
	unlisted?: boolean;
	/** Keeps the page out of search engines. Unlisted pages are kept out unless this is `false`. */
	noindex?: boolean;
	draft?: boolean;
	/** `false` hides "On this page". */
	toc?: boolean;
}

export interface NavItem {
	href: string;
	label: string;
	/** Set when the page is not translated, to the language it is shown in. */
	fallback?: Locale;
}

export interface NavGroup {
	/** The sub-folder name, or `''` for the pages directly in the section. */
	label: string;
	items: NavItem[];
}

export interface NavSection {
	key: string;
	title: string;
	groups: NavGroup[];
}

const frontmatter = import.meta.glob<Metadata | undefined>('/content/**/*.mdx', {
	eager: true,
	query: '?metadata',
	import: 'metadata'
});

// Drafts exist in `vite dev` only.
const published = Object.entries(frontmatter).filter(
	([, metadata]) => import.meta.env.DEV || !metadata?.draft
);

/** The published pages of a language, by path without `.mdx`. */
function pagesIn(locale: Locale) {
	const prefix = `/content/${locale}/`;
	return new Map(
		published
			.filter(([file]) => file.startsWith(prefix))
			.map(([file, metadata]) => [
				file.slice(prefix.length, -'.mdx'.length),
				{ locale, file, metadata: metadata ?? {} }
			])
	);
}

/** The pages a language shows: its own, and the default language's for the untranslated ones. */
function pagesFor(locale: Locale) {
	return new Map([...pagesIn(defaultLocale), ...pagesIn(locale)]);
}

/** The page at a URL path, such as `self-hosting/quick-start` or `self-hosting`. */
export function findPage(locale: Locale, path: string) {
	const pages = pagesFor(locale);
	return path ? (pages.get(path) ?? pages.get(`${path}/index`)) : pages.get('index');
}

/** The URL path of every page in a language, such as `self-hosting/quick-start`, or an empty string for the start page. */
export function pagePaths(locale: Locale) {
	return [...pagesFor(locale).keys()].map((path) => path.replace(/(^|\/)index$/, ''));
}

/**
 * The Markdown version of a docs page: `/en/docs/self-hosting/quick-start` becomes `/en/docs/self-hosting/quick-start.md`.
 * The start page, `/en/docs`, becomes `/en/docs/index.md`.
 */
export function markdownHref(pathname: string) {
	const path = pathname.replace(/\/$/, '');
	return /^\/[^/]+\/docs$/.test(path) ? `${path}/index.md` : `${path}.md`;
}

const titleFromFolder = (name: string) =>
	name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ');

/** The sidebar of a language. Unlisted pages are left out. */
export function sidebar(locale: Locale): NavSection[] {
	const listed = [...pagesFor(locale)]
		.filter(([, page]) => !page.metadata.unlisted)
		.map(([path, page]) => {
			const folders = path.split('/');
			const name = folders.pop() ?? '';
			const route = (name === 'index' ? folders : [...folders, name]).join('/');

			return {
				section: folders[0] ?? '',
				group: folders.slice(1).join('/'),
				isIndex: name === 'index',
				order: page.metadata.order ?? 100,
				item: {
					href: route ? `/${locale}/docs/${route}` : `/${locale}/docs`,
					label: page.metadata.sidebarLabel ?? page.metadata.title ?? titleFromFolder(name),
					fallback: page.locale === locale ? undefined : page.locale
				} satisfies NavItem
			};
		})
		.sort(
			(a, b) =>
				a.group.localeCompare(b.group, locale) ||
				Number(b.isIndex) - Number(a.isIndex) ||
				a.order - b.order ||
				a.item.label.localeCompare(b.item.label, locale)
		);

	const known = Object.keys(sections);
	const position = (key: string) => (known.includes(key) ? known.indexOf(key) : known.length);

	return [...new Set(listed.map((page) => page.section))]
		.sort((a, b) => position(a) - position(b) || a.localeCompare(b, locale))
		.map((key) => {
			const inSection = listed.filter((page) => page.section === key);
			return {
				key,
				title: sections[key]?.[locale] ?? sections[key]?.en ?? titleFromFolder(key),
				groups: [...new Set(inSection.map((page) => page.group))].map((group) => ({
					label: group.split('/').map(titleFromFolder).join(' / '),
					items: inSection.filter((page) => page.group === group).map((page) => page.item)
				}))
			};
		});
}
