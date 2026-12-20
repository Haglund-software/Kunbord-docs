<!--
	A highlighted note in a page. The default title follows the page language.
	<Callout type="warning" title="Back up first">Deleting is permanent.</Callout>
-->
<script lang="ts">
import type { Snippet } from 'svelte';
import { page } from '$app/state';
import { defaultLocale, isLocale } from '#lib/i18n.ts';
import { ui } from '#lib/ui.ts';

type Type = 'note' | 'tip' | 'warning' | 'danger';

interface Props {
	type?: Type;
	title?: string;
	children?: Snippet;
}

let { type = 'note', title, children }: Props = $props();

const styles: Record<Type, string> = {
	note: 'alert-info',
	tip: 'alert-success',
	warning: 'alert-warning',
	danger: 'alert-error'
};

const locale = $derived(isLocale(page.params.locale) ? page.params.locale : defaultLocale);
const heading = $derived(title ?? ui(locale)[type]);
</script>

<aside class={['mb-[1.25em] alert alert-soft', styles[type]]} aria-label={heading}>
	<div>
		<p
			class={[
				'not-prose mb-1 font-semibold',
				{ 'note-title': type === 'note', 'tip-title': type === 'tip' }
			]}
		>
			{heading}
		</p>
		<div class="text-base-content *:first:mt-0 *:last:mb-0">
			{@render children?.()}
		</div>
	</div>
</aside>

<style>
/* The dark theme's blue and green are too dark for text. Each theme sets color-scheme. */
.note-title {
	color: light-dark(var(--color-info), var(--color-base-content));
}
.tip-title {
	color: light-dark(var(--color-success), oklch(72% 0.19 142.495));
}
</style>
