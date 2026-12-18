import { sidebar } from '#lib/docs.ts';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params }) => ({
	locale: params.locale,
	sections: sidebar(params.locale)
});
