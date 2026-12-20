import { error } from '@sveltejs/kit';
import type {} from '@mdsvex/plugin-toc';
import type { PluginData } from 'mdsvex';
import type { Component } from 'svelte';
import { findPage } from '#lib/docs.ts';
import type { PageLoad } from './$types';

const pages = import.meta.glob<{ default: Component; plugin_data?: PluginData }>(
	'/content/**/*.mdx'
);

export const load: PageLoad = async ({ params }) => {
	const match = findPage(params.locale, params.path.replace(/\/$/, ''));
	if (!match) error(404, 'Page not found');

	const { default: Content, plugin_data } = await pages[match.file]();
	return {
		locale: match.locale,
		targetPath: match.file,
		metadata: match.metadata,
		Content,
		headings: match.metadata.toc === false ? [] : (plugin_data?.toc?.headings ?? [])
	};
};
