<script lang="ts">
import { setContext, type Snippet } from 'svelte';
import { TAB_PASS, type TabPass, type Tabs } from './tabs';

let { kind, tabs, children }: { kind: TabPass['kind']; tabs: Tabs; children: Snippet } = $props();

let count = 0;
setContext<TabPass>(TAB_PASS, {
	get kind() {
		return kind;
	},
	get tabs() {
		return tabs;
	},
	next: () => count++
});
</script>

{@render children()}
