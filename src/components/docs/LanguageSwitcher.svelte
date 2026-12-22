<!-- Links to the current page in each language. -->
<script lang="ts">
  import { page } from "$app/state";
  import { localeKey, localeNames, locales, type Locale } from "#lib/i18n.ts";

  let { current, label }: { current: Locale; label: string } = $props();

  // The path after the language: `/no/docs/self-hosting` gives `/docs/self-hosting`.
  const path = $derived(page.url.pathname.slice(`/${current}`.length));

  // The language is saved on click only. Saving it without the reader asking could need consent.
</script>

<nav class="mb-4 flex gap-1" aria-label={label}>
  {#each locales as locale (locale)}
    <a
      class={["btn btn-sm", locale === current ? "btn-neutral" : "btn-ghost"]}
      href="/{locale}{path}"
      hreflang={locale}
      lang={locale}
      aria-current={locale === current ? "true" : undefined}
      onclick={() => localStorage.setItem(localeKey, locale)}
    >
      {localeNames[locale]}
    </a>
  {/each}
</nav>
