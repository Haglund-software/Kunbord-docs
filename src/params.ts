import { defineParams } from '@sveltejs/kit/params';
import { isLocale } from './lib/i18n.ts';

export const params = defineParams({
	// `[locale=locale]` routes only match known languages, and type `params.locale` as `Locale`.
	locale: (value) => (isLocale(value) ? value : undefined)
});
