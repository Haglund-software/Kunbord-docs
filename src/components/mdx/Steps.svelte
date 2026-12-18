<!-- Numbered steps with a line between them. Wrap a normal Markdown list. -->
<script lang="ts">
import type { Snippet } from 'svelte';

let { children }: { children?: Snippet } = $props();
</script>

<div class="steps-list">
	{@render children?.()}
</div>

<style>
/* Sizes are in `em`, so they follow the article's text size on wide screens. */
.steps-list {
	margin-bottom: 1.25em;
}

.steps-list > :global(ol) {
	list-style: none;
	counter-reset: step;
	margin-block: 0;
	padding-inline-start: 0;
}

.steps-list > :global(ol > li) {
	position: relative;
	counter-increment: step;
	margin-block: 0;
	padding-block-end: 1em;
	padding-inline-start: 2.75em;
}

.steps-list > :global(ol > li:last-child) {
	padding-block-end: 0;
}

.steps-list > :global(ol > li > :first-child) {
	margin-block-start: 0;
}

.steps-list > :global(ol > li > :last-child) {
	margin-block-end: 0;
}

.steps-list > :global(ol > li)::before {
	content: counter(step);
	position: absolute;
	inset-block-start: 0;
	inset-inline-start: 0;
	display: grid;
	place-items: center;
	width: 2em;
	height: 2em;
	border-radius: var(--radius-selector);
	background: var(--color-neutral);
	color: var(--color-neutral-content);
	font-size: 0.875em;
	font-weight: 600;
}

.steps-list > :global(ol > li:not(:last-child))::after {
	content: "";
	position: absolute;
	inset-block: 2em 0.25em;
	inset-inline-start: 0.875em;
	border-inline-start: var(--border) solid
		color-mix(in oklab, var(--color-base-content) 25%, transparent);
}
</style>
