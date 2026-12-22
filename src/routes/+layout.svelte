<script lang="ts">
  import "./layout.css";
  import favicon from "#lib/assets/favicon.svg";
  import { ui } from "#lib/ui.ts";
  import CloudBar from "../components/CloudBar.svelte";
  import DocsFooter from "../components/docs/DocsFooter.svelte";
  import GlobalAppBar from "../components/GlobalAppBar.svelte";
  import type { LayoutProps } from "./$types";

  let { data, children }: LayoutProps = $props();

  const texts = $derived(ui(data.locale));

  // The server sets the language of the first page. This follows the reader to another one.
  $effect(() => {
    document.documentElement.lang = data.locale;
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<!-- At least as tall as the window, so the footer is at the bottom on short pages too. -->
<div class="flex min-h-dvh flex-col">
  <!-- Every page's <main> has this id. -->
  <a
    class="btn absolute inset-s-4 top-3 z-10 btn-neutral not-focus:sr-only"
    href="#main-content"
  >
    {texts.skipToContent}
  </a>
  <CloudBar locale={data.locale} />
  <GlobalAppBar sections={data.sections} locale={data.locale} />
  <div class="grow">{@render children()}</div>
  <DocsFooter locale={data.locale} />
</div>
