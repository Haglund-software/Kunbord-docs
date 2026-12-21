import { findPage, markdownHref, sidebar } from '../docs.ts';
import { defaultLocale, docsHref, localeNames, locales, type Locale } from '../i18n.ts';

/** The name and summary at the top of `llms.txt`. */
export const site = {
	name: 'Kunbord',
	summary:
		'Encrypted kanban for you and your team. These docs cover using Kunbord, running it on your own server, and connecting other services to it.'
};

// Server-only (src/lib/server), so the page sources never reach the browser.
const sources = import.meta.glob<string>('/content/**/*.mdx', {
	eager: true,
	query: '?raw',
	import: 'default'
});

/**
 * The address links start with. While prerendering, SvelteKit only knows the real domain when
 * `paths.origin` is set (see vite.config.ts), so without it the links stay root-relative.
 */
export const originOf = (url: URL) => (url.origin === 'http://sveltekit-prerender' ? '' : url.origin);

/** Rewrites one line of Markdown outside code: images become their alt text, and links get the language. */
function rewriteText(text: string, locale: Locale, origin: string) {
	const link = (href: string) => origin + docsHref(href, locale);
	return text
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, (_, alt: string) => (alt ? `[Image: ${alt}]` : ''))
		.replace(/\]\((\/[^)\s]*)/g, (_, href: string) => `](${link(href)}`)
		.replace(/href="(\/[^"]*)"/g, (_, href: string) => `href="${link(href)}"`);
}

/** The Markdown of a content file, without its frontmatter. Code blocks and code spans are left as they are. */
export function pageMarkdown(file: string, locale: Locale, origin: string) {
	const body = (sources[file] ?? '').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');

	let fence = '';
	const lines = body.split(/\r?\n/).map((line) => {
		const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
		if (fence) {
			if (marker?.startsWith(fence)) fence = '';
			return line;
		}
		if (marker) {
			fence = marker;
			return line;
		}
		// Odd parts are code spans.
		return line
			.split(/(`[^`]*`)/)
			.map((part, i) => (i % 2 ? part : rewriteText(part, locale, origin)))
			.join('');
	});

	return `${lines.join('\n').trim()}\n`;
}

/** The listed pages of a language in sidebar order, with their content file and frontmatter. */
function listedPages(locale: Locale) {
	const prefix = `/${locale}/docs`;
	return sidebar(locale).map((section) => ({
		title: section.title,
		pages: section.groups.flatMap((group) =>
			group.items.flatMap((item) => {
				const page = findPage(locale, item.href.slice(prefix.length + 1));
				return page ? [{ href: item.href, label: item.label, ...page }] : [];
			})
		)
	}));
}

/** `llms.txt` for a language: a list of its pages, linking to their Markdown. See https://llmstxt.org. */
export function llmsIndex(locale: Locale, origin: string) {
	const lines = [`# ${site.name}`, '', `> ${site.summary}`, ''];

	for (const section of listedPages(locale)) {
		lines.push(`## ${section.title}`, '');
		for (const page of section.pages) {
			const title = page.metadata.title ?? page.label;
			const description = page.metadata.description ? `: ${page.metadata.description}` : '';
			lines.push(`- [${title}](${origin}${markdownHref(page.href)})${description}`);
		}
		lines.push('');
	}

	lines.push('## Optional', '');
	if (locale === defaultLocale) {
		lines.push(`- [All pages in one file](${origin}/llms-full.txt): every page above, in this order`);
	}
	for (const other of locales.filter((l) => l !== locale)) {
		const href = other === defaultLocale ? '/llms.txt' : `/${other}/llms.txt`;
		lines.push(`- [${localeNames[other]}](${origin}${href}): the same list in ${localeNames[other]}`);
	}

	return `${lines.join('\n').trim()}\n`;
}

/** `llms-full.txt`: every listed page of a language, in sidebar order, in one file. */
export function llmsFull(locale: Locale, origin: string) {
	const pages = listedPages(locale).flatMap((section) => section.pages);
	return pages
		.map((page) => `Source: ${origin}${page.href}\n\n${pageMarkdown(page.file, page.locale, origin)}`)
		.join('\n---\n\n');
}

export const markdownHeaders = { 'content-type': 'text/markdown; charset=utf-8' };
export const textHeaders = { 'content-type': 'text/plain; charset=utf-8' };
