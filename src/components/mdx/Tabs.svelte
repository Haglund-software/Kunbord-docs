<!--
	Tabbed content. The first tab starts open.
	<Tabs label="Package manager">
		<Tab label="bun">…</Tab>
		<Tab label="npm">…</Tab>
	</Tabs>
-->
<script lang="ts">
import type { Snippet } from 'svelte';
import TabPass from './TabPass.svelte';
import type { Tabs } from './tabs';

/** `label` is the accessible name for the tab list. */
let { label, children }: { label?: string; children: Snippet } = $props();

const id = $props.id();
let active = $state(0);

const tabs: Tabs = {
	id,
	get active() {
		return active;
	},
	select: (index) => (active = index)
};

function onkeydown(event: KeyboardEvent & { currentTarget: HTMLElement }) {
	const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
	if (!step) return;

	const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
	const next = buttons[(active + step + buttons.length) % buttons.length];
	next.focus();
	next.click();
	event.preventDefault();
}
</script>

<div class="mb-[1.25em]">
	<div
		class="tabs-border mb-3 tabs border-b border-base-300"
		role="tablist"
		aria-label={label}
		tabindex="-1"
		{onkeydown}
	>
		<TabPass kind="button" {tabs}>{@render children()}</TabPass>
	</div>
	<TabPass kind="panel" {tabs}>{@render children()}</TabPass>
</div>
