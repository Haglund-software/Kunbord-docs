<!-- Replaces code blocks, so the copy button follows the page language. -->
<script lang="ts">
import '@mdsvex/plugin-code-blocks/code-blocks.css';
import { onDestroy, type Snippet } from 'svelte';
import { page } from '$app/state';
import { defaultLocale, isLocale } from '#lib/i18n.ts';
import { ui } from '#lib/ui.ts';

interface Props {
	children?: Snippet;
	code?: string;
	lang?: string;
	title?: string;
	caption?: string;
	nocopy?: boolean | string;
}

let { children, code, lang, title, caption, nocopy }: Props = $props();

const texts = $derived(ui(isLocale(page.params.locale) ? page.params.locale : defaultLocale));

let status = $state<'copied' | 'copyFailed'>();
let timer: ReturnType<typeof setTimeout> | undefined;

async function copy() {
	clearTimeout(timer);
	try {
		await navigator.clipboard.writeText(code ?? '');
		status = 'copied';
	} catch {
		// The browser blocks copying on pages without HTTPS.
		status = 'copyFailed';
	}
	timer = setTimeout(() => (status = undefined), 2000);
}

onDestroy(() => clearTimeout(timer));

/** Lets the keyboard reach a code block that scrolls sideways. Not every browser does that by itself. */
function focusWhenScrollable(body: HTMLElement) {
	const pre = body.querySelector('pre');
	if (!pre) return;
	const observer = new ResizeObserver(() => {
		if (pre.scrollWidth > pre.clientWidth) pre.tabIndex = 0;
		else pre.removeAttribute('tabindex');
	});
	observer.observe(pre);
	return () => observer.disconnect();
}
</script>

<div class="code-block" data-language={lang || undefined}>
	{#if title}
		<div class="code-block-title">{title}</div>
	{/if}
	<div class="code-block-body" {@attach focusWhenScrollable}>
		{#if !nocopy && code !== undefined}
			<div class="code-block-actions">
				<!-- Screen readers announce changes in here, so it has to exist from the start. -->
				<span class="code-block-status" role="status">{status ? texts[status] : ''}</span>
				<button
					type="button"
					class="code-block-copy"
					aria-label={title ? `${texts.copyCode}: ${title}` : texts.copyCode}
					onclick={copy}
				>
					{texts.copy}
				</button>
			</div>
		{/if}
		{@render children?.()}
	</div>
	{#if caption}
		<div class="code-block-caption">{caption}</div>
	{/if}
</div>
