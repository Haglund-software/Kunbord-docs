import { error } from '@sveltejs/kit';
import { findPage, pagePaths } from '#lib/docs.ts';
import { defaultLocale } from '#lib/i18n.ts';
import type { PageLoad } from './$types';

// The page is only a redirect, so it needs none of the app's JavaScript.
export const csr = false;

// Every page in the default language also exists in the others, so these links always work.
export const entries = () => pagePaths(defaultLocale).map((path) => ({ path }));

export const load: PageLoad = ({ params }) => {
	const path = params.path.replace(/\/$/, '');
	if (!findPage(defaultLocale, path)) error(404, 'Page not found');

	return { path: path && `/${path}` };
};
