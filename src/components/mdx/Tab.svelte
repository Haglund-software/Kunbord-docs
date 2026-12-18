<!-- One panel inside <Tabs>. `label` is the text on its tab button. -->
<script lang="ts">
import { getContext, type Snippet } from 'svelte';
import { TAB_PASS, type TabPass } from './tabs';

let { label, children }: { label: string; children?: Snippet } = $props();

const pass = getContext<TabPass>(TAB_PASS);
const index = pass.next();
const selected = $derived(pass.tabs.active === index);
</script>

{#if pass.kind === 'button'}
	<button
		class={['tab', selected && 'tab-active']}
		id="{pass.tabs.id}-tab-{index}"
		type="button"
		role="tab"
		aria-selected={selected}
		aria-controls="{pass.tabs.id}-panel-{index}"
		tabindex={selected ? 0 : -1}
		onclick={() => pass.tabs.select(index)}
	>
		{label}
	</button>
{:else}
	<div
		id="{pass.tabs.id}-panel-{index}"
		role="tabpanel"
		aria-labelledby="{pass.tabs.id}-tab-{index}"
		// biome-ignore lint/a11y/noNoninteractiveTabindex: lets keyboard users reach the panel's text (WAI-ARIA tabs pattern)
		tabindex="0"
		hidden={!selected}
	>
		{@render children?.()}
	</div>
{/if}
