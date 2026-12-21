<!-- Links to the pages before and after this one, in sidebar order. -->
<script lang="ts">
  import { page } from "$app/state";
  import type { NavSection } from "#lib/docs.ts";
  import type { Locale } from "#lib/i18n.ts";
  import { ui } from "#lib/ui.ts";

  let { sections, locale }: { sections: NavSection[]; locale: Locale } =
    $props();

  const texts = $derived(ui(locale));

  const items = $derived(
    sections.flatMap((section) =>
      section.groups.flatMap((group) => group.items),
    ),
  );
  const index = $derived(
    items.findIndex(
      (item) => item.href === page.url.pathname.replace(/\/$/, ""),
    ),
  );
  // A page that isn't in the sidebar (unlisted) gets no links.
  const previous = $derived(index > 0 ? items[index - 1] : undefined);
  const next = $derived(index >= 0 ? items[index + 1] : undefined);

  const card =
    "card card-border border-base-300 bg-base-100 px-4 py-3 hover:bg-base-200";
</script>

{#if previous || next}
  <nav
    class="mx-auto grid max-w-[80ch] gap-4 px-6 pb-12 sm:grid-cols-2"
    aria-label={texts.pager}
  >
    {#if previous}
      <a class={card} href={previous.href} rel="prev">
        <span class="text-sm text-base-content/70">← {texts.previous}</span>
        <span class="font-semibold">{previous.label}</span>
      </a>
    {/if}
    {#if next}
      <a class={[card, "text-end sm:col-start-2"]} href={next.href} rel="next">
        <span class="text-sm text-base-content/70">{texts.next} →</span>
        <span class="font-semibold">{next.label}</span>
      </a>
    {/if}
  </nav>
{/if}
