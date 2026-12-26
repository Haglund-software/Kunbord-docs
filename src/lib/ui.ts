import type { Locale } from './i18n.ts';

/** Every text outside the pages, in English. */
const english = {
	skipToContent: 'Skip to content',
	cloudQuestion: 'Looking for Kunbord Cloud?',
	cloudNotice: 'Kunbord Cloud will be replaced by the self-hosted version on 11 January 2027.',
	mainMenu: 'Main menu',
	menu: 'Menu',
	home: 'Home',
	docs: 'Docs',
	docsOverview: 'Overview',
	docsMenu: 'Docs menu',
	language: 'Language',
	onThisPage: 'On this page',

	theme: 'Theme',
	themeSystem: 'System',
	themeLight: 'Light',
	themeDark: 'Dark',
	themeSaved: 'Your theme is saved in this browser.',

	pager: 'Previous and next page',
	previous: 'Previous',
	next: 'Next',

	editPage: 'Edit this page on GitHub',
	viewMarkdown: 'View as Markdown',

	copy: 'Copy',
	copyCode: 'Copy code',
	copied: 'Copied',
	copyFailed: 'Copy failed',

	untranslatedTitle: 'Not translated yet',
	untranslatedText: 'This page is not available in your language yet, so it is shown in English.',

	footerLinks: 'Links',
	madeBy: 'Made by',
	license: 'AGPL-3.0 license',
	privacy: 'Privacy',
	orgNumber: 'Org. no.',
	country: 'Norway',
	notVatRegistered: 'Not VAT registered',

	// The default titles of <Callout>.
	note: 'Note',
	tip: 'Tip',
	warning: 'Warning',
	danger: 'Danger'
};

/** The other languages. Texts left out here are shown in English. */
const translations: Partial<Record<Locale, Partial<typeof english>>> = {
	no: {
		skipToContent: 'Hopp til innholdet',
		cloudQuestion: 'Ser du etter Kunbord Cloud?',
		cloudNotice: '11. januar 2027 erstattes Kunbord Cloud av versjonen du drifter selv.',
		mainMenu: 'Hovedmeny',
		menu: 'Meny',
		home: 'Hjem',
		docs: 'Dokumentasjon',
		docsOverview: 'Oversikt',
		docsMenu: 'Dokumentasjonsmeny',
		language: 'Språk',
		onThisPage: 'På denne siden',

		theme: 'Tema',
		themeSystem: 'System',
		themeLight: 'Lyst',
		themeDark: 'Mørkt',
		themeSaved: 'Temaet ditt lagres i denne nettleseren.',

		pager: 'Forrige og neste side',
		previous: 'Forrige',
		next: 'Neste',

		editPage: 'Rediger denne siden på GitHub',
		viewMarkdown: 'Vis som Markdown',

		copy: 'Kopier',
		copyCode: 'Kopier koden',
		copied: 'Kopiert',
		copyFailed: 'Kunne ikke kopiere',

		untranslatedTitle: 'Ikke oversatt ennå',
		untranslatedText: 'Denne siden finnes ikke på norsk ennå, så den vises på engelsk.',

		footerLinks: 'Lenker',
		madeBy: 'Laget av',
		license: 'AGPL-3.0-lisens',
		privacy: 'Personvern',
		orgNumber: 'Org.nr.',
		country: 'Norge',
		notVatRegistered: 'Ikke MVA-registrert',

		note: 'Merk',
		tip: 'Tips',
		warning: 'Advarsel',
		danger: 'Fare'
	}
};

/** The interface texts in a language. */
export function ui(locale: Locale) {
	return { ...english, ...translations[locale] };
}
