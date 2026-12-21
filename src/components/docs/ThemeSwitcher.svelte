<!-- Picks a light or dark theme, or follows the system setting. -->
<script lang="ts">
  import type { Locale } from "#lib/i18n.ts";
  import { themeState } from "#lib/theme.svelte.ts";
  import type { Theme } from "#lib/theme.ts";
  import { ui } from "#lib/ui.ts";

  let { locale }: { locale: Locale } = $props();

  const texts = $derived(ui(locale));

  const options = $derived<{ theme?: Theme; name: string }[]>([
    { name: texts.themeSystem },
    { theme: "wireframe", name: texts.themeLight },
    { theme: "black", name: texts.themeDark },
  ]);
</script>

<fieldset class="mb-4 flex min-w-0 gap-1" aria-label={texts.theme}>
  {#each options as option (option.theme)}
    <button
      class={[
        "btn btn-sm",
        themeState.picked === option.theme ? "btn-neutral" : "btn-ghost",
      ]}
      type="button"
      aria-pressed={themeState.picked === option.theme}
      onclick={() => themeState.select(option.theme)}
    >
      {option.name}
    </button>
  {/each}
</fieldset>
