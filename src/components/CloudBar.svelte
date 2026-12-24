<!-- The bar above every page, for people who came to kunbord.com for the hosted app. -->
<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import { cloudApp } from "#lib/footer.ts";
  import type { Locale } from "#lib/i18n.ts";
  import { ui } from "#lib/ui.ts";

  let { locale }: { locale: Locale } = $props();

  const texts = $derived(ui(locale));
</script>

<!-- One line on every screen: the menus in GlobalAppBar are placed by this height. -->
<aside class="h-10 bg-base-content text-sm text-base-100">
  <a class="flex h-full items-center justify-center gap-2 px-4" href={cloudApp}>
    <span class="truncate">{texts.cloudQuestion}</span>
    <span class="font-semibold underline underline-offset-4 max-sm:sr-only">
      {new URL(cloudApp).host}
    </span>
    <ArrowRight class="size-4 shrink-0" aria-hidden="true" />
  </a>
</aside>
