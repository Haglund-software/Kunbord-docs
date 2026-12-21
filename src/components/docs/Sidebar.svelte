<script lang="ts">
  import { page } from "$app/state";
  import type { NavSection } from "#lib/docs.ts";

  let { sections, label }: { sections: NavSection[]; label: string } = $props();

  const current = $derived(page.url.pathname.replace(/\/$/, ""));
</script>

<nav aria-label={label} class="text-base-content">
  <ul class="menu min-w-48 max-w-48">
    {#each sections as section (section.key)}
      <li>
        <details class="mb-4 max-w-48" open>
          <summary class="text-nowrap flex-1">
            {section.title}
          </summary>
          {#each section.groups as group (group.label)}
            {#if group.label}
              <p class="mt-3 px-3 text-xs font-semibold uppercase">
                {group.label}
              </p>
            {/if}
            <ul aria-label={group.label || undefined}>
              {#each group.items as item (item.href)}
                <li>
                  <a
                    class={[
                      "flex items-center justify-between gap-2 rounded-md px-2 py-1 text-sm text-balance ",
                      current === item.href
                        ? "bg-neutral font-medium text-neutral-content"
                        : "text-base-content hover:bg-neutral hover:text-neutral-content",
                    ]}
                    href={item.href}
                    aria-current={current === item.href ? "page" : undefined}
                  >
                    {item.label}
                    {#if item.fallback}
                      <span
                        class="badge flex items-baseline badge-outline badge-warning"
                      >
                        {item.fallback}
                      </span>
                    {/if}
                  </a>
                </li>
              {/each}
            </ul>
          {/each}
        </details>
      </li>
    {/each}
  </ul>
</nav>
