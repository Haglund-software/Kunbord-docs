<script lang="ts">
import { page } from '$app/state';
import type { NavSection } from '#lib/docs.ts';

let { sections, label }: { sections: NavSection[]; label: string } = $props();

const current = $derived(page.url.pathname.replace(/\/$/, ''));
</script>

<nav aria-label={label} class="text-base-content">
	{#each sections as section (section.key)}
		<details class="group mb-4" open>
			<summary class="flex cursor-pointer list-none items-center justify-between font-semibold">
				{section.title}
				<span class="transition-transform group-open:rotate-90" aria-hidden="true"> › </span>
			</summary>
			{#each section.groups as group (group.label)}
				{#if group.label}
					<p class="mt-3 px-2 text-xs font-semibold uppercase">{group.label}</p>
				{/if}
				<ul class="mt-1">
					{#each group.items as item (item.href)}
						<li>
							<a
								class={[
									'flex items-center justify-between gap-2 rounded-md px-2 py-1 text-sm',
									current === item.href
										? 'bg-neutral font-medium text-neutral-content'
										: 'text-base-content hover:bg-neutral hover:text-neutral-content'
								]}
								href={item.href}
								aria-current={current === item.href ? 'page' : undefined}
							>
								{item.label}
								{#if item.fallback}
									<span class="badge flex items-baseline badge-outline badge-warning">
										{item.fallback}
									</span>
								{/if}
							</a>
						</li>
					{/each}
				</ul>
			{/each}
		</details>
	{/each}
</nav>
