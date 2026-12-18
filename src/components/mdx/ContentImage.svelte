<!-- Replaces Markdown images. mdsvex imports local files; a title becomes a caption. -->
<script lang="ts">
import type { Picture } from '@sveltejs/enhanced-img';

interface Props {
	src: string | Picture;
	alt?: string;
	title?: string;
}

let { src, alt = '', title }: Props = $props();
</script>

{#snippet picture()}
	<enhanced:img {src} {alt} loading="lazy" decoding="async" />
{/snippet}

{#if title}
	<figure>
		{@render picture()}
		<figcaption>{title}</figcaption>
	</figure>
{:else}
	{@render picture()}
{/if}
