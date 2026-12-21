import type { Locale } from './i18n.ts';

/**
 * Sidebar sections in the order they are shown. The key is the folder under `content/<language>/`,
 * and `''` is for the pages directly in it. Folders not listed here come last, named after the folder.
 * Languages without a title use the English one.
 */
export const sections: Record<string, { en: string } & Partial<Record<Locale, string>>> = {
	'': { en: 'Home', no: 'Hjem' },
	'self-hosting': { en: 'Self-hosting', no: 'Egen server' },
	'connecting-services': { en: 'Connecting services', no: 'Koble til tjenester' },
	guides: { en: 'Guides', no: 'Veiledninger' },
	account: { en: 'Account', no: 'Konto' },
	deployment: { en: 'Deployment', no: 'Publisering' }
};
