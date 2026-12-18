<!--
	A card that links somewhere. The whole card is clickable.
	<LinkCard title="Getting started" href="/guides/getting-started" description="Create your first page." />
-->
<script lang="ts">
import { page } from '$app/state';
import { localizeHref } from '#lib/i18n.ts';

interface Props {
	title: string;
	href: string;
	description?: string;
}

let { title, href, description }: Props = $props();
</script>

<div class="card relative border-base-300 bg-base-100 p-4 card-border hover:bg-base-200">
	<a
		class="flex items-center justify-between gap-2 font-semibold after:absolute after:inset-0"
		href={localizeHref(href, page.params.locale)}
	>
		{title}
		<span aria-hidden="true">→</span>
	</a>
	{#if description}
		<p class="mt-1 text-sm text-base-content/70">{description}</p>
	{/if}
</div>
