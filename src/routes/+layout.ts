import { sidebar } from '#lib/docs.ts';
import { defaultLocale } from '#lib/i18n.ts';
import type { LayoutLoad } from './$types';

export const prerender = true;

export const load: LayoutLoad = ({ params }) => {
	const locale = params.locale ?? defaultLocale;
	return { locale, sections: sidebar(locale) };
};
