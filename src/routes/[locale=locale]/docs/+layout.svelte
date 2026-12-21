<script lang="ts">
  import { afterNavigate } from "$app/navigation";
  import LanguageSwitcher from "../../../components/docs/LanguageSwitcher.svelte";
  import Sidebar from "../../../components/docs/Sidebar.svelte";
  import ThemeSwitcher from "../../../components/docs/ThemeSwitcher.svelte";
  import { ui } from "#lib/ui.ts";
  import type { LayoutProps } from "./$types";

  let { data, children }: LayoutProps = $props();

  // The sidebar is behind a button on narrow screens. The CSS below always shows it on wide ones.
  let open = $state(false);
  afterNavigate(() => {
    open = false;
  });

  const texts = $derived(ui(data.locale));
</script>

<div
  class="mx-auto w-full max-w-7xl lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6"
>
  <div class="p-6">
    <button
      class="btn btn-sm lg:hidden"
      type="button"
      aria-expanded={open}
      aria-controls="sidebar"
      onclick={() => (open = !open)}
    >
      {texts.docsMenu}
    </button>
    <div
      id="sidebar"
      class={[
        "sidebar mt-4 w-full rounded-box rounded-e-none border-e bg-base-100 lg:mt-0",
        { open },
      ]}
    >
      <LanguageSwitcher current={data.locale} label={texts.language} />
      <ThemeSwitcher locale={data.locale} />
      <p class="-mt-2 mb-4 text-xs text-base-content/70">
        {texts.choicesSaved}
      </p>
      <Sidebar sections={data.sections} label={texts.docsMenu} />
    </div>
  </div>

  <main id="main-content">
    {@render children()}
  </main>
</div>

<style>
  /* Below Tailwind's lg breakpoint the sidebar slides open. Browsers that can't animate to an
automatic height, and readers who prefer less motion, see it open at once. */
  @media (max-width: 63.99rem) {
    .sidebar:not(.open) {
      display: none;
      block-size: 0;
    }
    @media (prefers-reduced-motion: no-preference) {
      .sidebar {
        /* Hides what is outside the box while it slides, with room for the focus outlines. */
        clip-path: inset(-6px);
        interpolate-size: allow-keywords;
        transition:
          display 0.3s,
          block-size 0.3s ease-out;
        transition-behavior: allow-discrete;
      }
      @starting-style {
        .sidebar.open {
          block-size: 0;
        }
      }
    }
  }
</style>
