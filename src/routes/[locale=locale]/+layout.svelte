<script lang="ts">
import { afterNavigate } from '$app/navigation';
import DocsFooter from '../../components/docs/DocsFooter.svelte';
import LanguageSwitcher from '../../components/docs/LanguageSwitcher.svelte';
import ThemeSwitcher from '../../components/docs/ThemeSwitcher.svelte';
import Sidebar from '../../components/docs/Sidebar.svelte';
import { ui } from '#lib/ui.ts';
import type { LayoutProps } from './$types';

let { data, children }: LayoutProps = $props();

// The sidebar is behind a button on narrow screens.
let open = $state(false);
afterNavigate(() => {
	open = false;
});

const texts = $derived(ui(data.locale));

// The server sets the language of the first page. This follows the reader to another one.
$effect(() => {
	document.documentElement.lang = data.locale;
});
</script>

<!-- At least as tall as the window, so the footer is at the bottom on short pages too. -->
<div class="flex min-h-dvh flex-col">
	<div class="mx-auto w-full max-w-7xl grow lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6">
		<div class="p-6">
			<button
				class="btn btn-sm lg:hidden"
				type="button"
				aria-expanded={open}
				aria-controls="sidebar"
				onclick={() => (open = !open)}
			>
				{texts.menu}
			</button>
			<div id="sidebar" class={['mt-4 lg:mt-0 lg:block', !open && 'hidden']}>
				<LanguageSwitcher current={data.locale} label={texts.language} />
				<ThemeSwitcher locale={data.locale} />
				<p class="-mt-2 mb-4 text-xs text-base-content/70">{texts.choicesSaved}</p>
				<Sidebar sections={data.sections} label={texts.menu} />
			</div>
		</div>

		<main>
			{@render children()}
		</main>
	</div>

	<DocsFooter locale={data.locale} />
</div>
