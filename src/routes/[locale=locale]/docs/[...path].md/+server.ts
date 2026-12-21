import { error } from '@sveltejs/kit';
import { findPage, pagePaths } from '#lib/docs.ts';
import { locales } from '#lib/i18n.ts';
import { markdownHeaders, originOf, pageMarkdown } from '#lib/server/llms.ts';
import type { EntryGenerator, RequestHandler } from './$types';

// Every page as Markdown, at its address plus `.md`. The start page is `/<language>/docs/index.md`.
export const prerender = true;

export const entries: EntryGenerator = () =>
	locales.flatMap((locale) => pagePaths(locale).map((path) => ({ locale, path: path || 'index' })));

export const GET: RequestHandler = ({ params, url }) => {
	const match = findPage(params.locale, params.path);
	if (!match) error(404, 'Page not found');

	return new Response(pageMarkdown(match.file, match.locale, originOf(url)), {
		headers: markdownHeaders
	});
};
