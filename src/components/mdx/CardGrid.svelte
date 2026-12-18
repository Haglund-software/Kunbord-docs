<!-- Lays out <LinkCard>s in a grid: one column on phones, two from `md` up. -->
<script lang="ts">
import type { Snippet } from 'svelte';

let { children }: { children?: Snippet } = $props();
</script>

<div class="not-prose mb-[1.25em] grid gap-4 md:grid-cols-2">
	{@render children?.()}
</div>
