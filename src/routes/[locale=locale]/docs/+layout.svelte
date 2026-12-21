<script lang="ts">
  import { afterNavigate } from "$app/navigation";
  import LanguageSwitcher from "../../../components/docs/LanguageSwitcher.svelte";
  import Sidebar from "../../../components/docs/Sidebar.svelte";
  import ThemeSwitcher from "../../../components/docs/ThemeSwitcher.svelte";
  import { ui } from "#lib/ui.ts";
  import type { LayoutProps } from "./$types";
  import { slide } from "svelte/transition";
  let { data, children }: LayoutProps = $props();

  // The sidebar is behind a button on narrow screens. The CSS below always shows it on wide ones.
  let open = $state(false);
  afterNavigate(() => {
    open = false;
  });

  const texts = $derived(ui(data.locale));
  let y = $state.raw(0);
  let showSidebar = $derived(y >= 1024);
</script>

<svelte:window bind:innerWidth={y} />

<div
  class="mx-auto w-full max-w-7xl lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6"
>
  <div class="p-6">
    <button
      class={["btn btn-sm lg:hidden", open ? "bg-accent btn-active" : ""]}
      type="button"
      aria-expanded={open}
      aria-controls="sidebar"
      onclick={() => (open = !open)}
    >
      {texts.docsMenu}
    </button>
    {#if showSidebar || open}
      <div
        transition:slide|global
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
    {/if}
  </div>

  <main id="main-content">
    {@render children()}
  </main>
</div>
