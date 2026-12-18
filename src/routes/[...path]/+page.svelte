<!-- Sends URLs without a language, such as `/guides`, to the language the reader picked or the default one. -->
<script lang="ts">
import { defaultLocale, localeKey, locales } from '#lib/i18n.ts';
import type { PageProps } from './$types';

let { data }: PageProps = $props();

const fallback = $derived(`/${defaultLocale}${data.path}`);
</script>

<svelte:head>
	<script
		data-key={localeKey}
		data-locales={locales.join(' ')}
		data-fallback={defaultLocale}
		data-path={data.path}
	>
	const { key, locales, fallback, path } = document.currentScript.dataset;
	let saved;
	try {
		saved = localStorage.getItem(key);
	} catch {}
	const locale = locales.split(' ').includes(saved) ? saved : fallback;
	location.replace(`/${locale}${path}${location.search}${location.hash}`);
	</script>
	<noscript><meta http-equiv="refresh" content="0;url={fallback}"></noscript>
</svelte:head>

<a href={fallback}>Documentation</a>
