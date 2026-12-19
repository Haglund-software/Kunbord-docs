import { browser } from '$app/env';
import { themeKey, themes, type Theme } from './theme.ts';

/**
 * The colour scheme for the whole app. Import `themeState` anywhere and read `dark`.
 * `picked` is the reader's choice (undefined means "System"), and `systemDark` follows the
 * operating system. On the server (prerendering) it keeps its defaults, because nothing is known
 * about the reader there.
 */
class ThemeState {
	/** The theme the reader picked, or undefined to follow the system. */
	picked = $state<Theme | undefined>(undefined);
	/** True when the operating system asks for dark mode. */
	systemDark = $state(false);
	/** The theme on screen now: the reader's choice, or else the system setting. */
	current = $derived<Theme>(this.picked ?? (this.systemDark ? 'black' : 'wireframe'));
	/** True when the dark theme is on screen. */
	dark = $derived(this.current === 'black');

	constructor() {
		if (!browser) return;

		// src/app.html has already set data-theme from localStorage before the first paint.
		const saved = document.documentElement.dataset.theme as Theme | undefined;
		this.picked = saved && themes.includes(saved) ? saved : undefined;

		const query = window.matchMedia('(prefers-color-scheme: dark)');
		this.systemDark = query.matches;
		query.addEventListener('change', (event) => {
			this.systemDark = event.matches;
		});
	}

	/** Shows a theme, or follows the system when given undefined. The choice is saved in this browser. */
	select(theme: Theme | undefined) {
		this.picked = theme;

		const root = document.documentElement;
		if (theme) {
			root.dataset.theme = theme;
			localStorage.setItem(themeKey, theme);
		} else {
			delete root.dataset.theme;
			localStorage.removeItem(themeKey);
		}
	}
}

export const themeState = new ThemeState();
