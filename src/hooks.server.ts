import type { Handle } from '@sveltejs/kit/hooks';

// Replaces the `lang` in `src/app.html` with the page's language. This also runs in the build, for
// every page it writes.
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) =>
			event.params.locale
				? html.replace('<html lang="en">', `<html lang="${event.params.locale}">`)
				: html,
		// SvelteKit doesn't preload fonts by default. With this, the text doesn't jump when the font loads.
		preload: ({ type }) => type === 'js' || type === 'css' || type === 'font'
	});
