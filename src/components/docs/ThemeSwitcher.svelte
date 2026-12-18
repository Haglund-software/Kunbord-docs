<!-- Picks a light or dark theme, or follows the system setting. -->
<script lang="ts">
import type { Locale } from '#lib/i18n.ts';
import { themeKey, type Theme } from '#lib/theme.ts';
import { ui } from '#lib/ui.ts';

let { locale }: { locale: Locale } = $props();

const texts = $derived(ui(locale));

const options = $derived<{ theme?: Theme; name: string }[]>([
	{ name: texts.themeSystem },
	{ theme: 'wireframe', name: texts.themeLight },
	{ theme: 'luxury', name: texts.themeDark }
]);

// `src/app.html` sets this attribute from localStorage before the page is painted.
let current = $state(
	typeof document === 'undefined'
		? undefined
		: (document.documentElement.dataset.theme as Theme | undefined)
);

function select(theme: Theme | undefined) {
	current = theme;

	const root = document.documentElement;
	if (theme) root.dataset.theme = theme;
	else delete root.dataset.theme;

	if (theme) localStorage.setItem(themeKey, theme);
	else localStorage.removeItem(themeKey);
}
</script>

<fieldset class="mb-4 flex min-w-0 gap-1" aria-label={texts.theme}>
	{#each options as option (option.theme)}
		<button
			class={['btn btn-sm', current === option.theme ? 'btn-neutral' : 'btn-ghost']}
			type="button"
			aria-pressed={current === option.theme}
			onclick={() => select(option.theme)}
		>
			{option.name}
		</button>
	{/each}
</fieldset>
