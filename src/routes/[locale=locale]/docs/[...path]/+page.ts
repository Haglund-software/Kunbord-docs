import { error } from '@sveltejs/kit';
import type {} from '@mdsvex/plugin-toc';
import type { PluginData } from 'mdsvex';
import type { Component } from 'svelte';
import { findPage, pagePaths } from '#lib/docs.ts';
import { locales } from '#lib/i18n.ts';
import type { EntryGenerator, PageLoad } from './$types';

const pages = import.meta.glob<{ default: Component; plugin_data?: PluginData }>(
	'/content/**/*.mdx'
);

// Every page is built, also one that nothing links to, such as the unlisted style guide.
export const entries: EntryGenerator = () =>
	locales.flatMap((locale) => pagePaths(locale).map((path) => ({ locale, path })));

export const load: PageLoad = async ({ params }) => {
	const path = params.path.replace(/\/$/, '');
	const match = findPage(params.locale, path);
	if (!match) error(404, 'Page not found');

	const { default: Content, plugin_data } = await pages[match.file]();
	return {
		locale: match.locale,
		translations: locales.filter((locale) => findPage(locale, path)?.locale === locale),
		targetPath: match.file,
		metadata: match.metadata,
		Content,
		headings: match.metadata.toc === false ? [] : (plugin_data?.toc?.headings ?? [])
	};
};
