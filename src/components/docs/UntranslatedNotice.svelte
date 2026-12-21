<!-- Shown when a page doesn't exist in the reader's language. -->
<script lang="ts">
  import type { Locale } from "#lib/i18n.ts";
  import { ui } from "#lib/ui.ts";

  /** `locale` is the language the reader chose, not the language of the page shown. */
  let { locale }: { locale: Locale } = $props();

  const texts = $derived(ui(locale));
</script>

<aside
  class="mx-auto mt-6 max-w-[80ch] px-6"
  lang={locale}
  aria-label={texts.untranslatedTitle}
>
  <div class="alert alert-soft alert-warning">
    <div>
      <p class="font-semibold">{texts.untranslatedTitle}</p>
      <p class="mt-1 text-base-content">{texts.untranslatedText}</p>
    </div>
  </div>
</aside>
