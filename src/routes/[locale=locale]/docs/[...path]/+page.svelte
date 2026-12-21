<script lang="ts">
  import Toc from "@mdsvex/plugin-toc/Toc.svelte";
  import { page } from "$app/state";
  import Pager from "../../../../components/docs/Pager.svelte";
  import UntranslatedNotice from "../../../../components/docs/UntranslatedNotice.svelte";
  import { ui } from "#lib/ui.ts";
  import type { PageProps } from "./$types";

  let { data, params }: PageProps = $props();

  const tocLabel = $derived(ui(params.locale).onThisPage);

  // An untranslated page shows another language's text, so search engines are sent to the original.
  const untranslated = $derived(data.locale !== params.locale);
  const original = $derived(
    page.url.origin +
      page.url.pathname.replace(`/${params.locale}`, `/${data.locale}`),
  );
</script>

<svelte:head>
  <title>{data.metadata?.title}</title>
  {#if data.metadata?.description}
    <meta name="description" content={data.metadata.description} />
  {/if}
  {#if untranslated}
    <link rel="canonical" href={original} />
    <meta name="robots" content="noindex" />
  {/if}
</svelte:head>

<div class="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem]">
  <div>
    {#if untranslated}
      <UntranslatedNotice locale={params.locale} />
    {/if}

    <article
      class="mx-auto prose max-w-[80ch] p-6 xl:prose-lg [&_:is(h1,h2,h3,h4,h5,h6)_a]:no-underline"
      lang={data.locale}
    >
      {#key data.targetPath}
        <data.Content />
      {/key}
    </article>
    <Pager sections={data.sections} locale={params.locale} />
  </div>

  {#if data.headings.length}
    <aside class="hidden pt-6 pr-6 xl:block">
      <div class="sticky top-6 text-sm text-base-content/70">
        <p class="mb-2 font-semibold text-base-content">{tocLabel}</p>
        <Toc
          headings={data.headings}
          aria-label={tocLabel}
          class="space-y-1 [&_a:hover]:text-base-content [&_a:hover]:underline [&_li]:mt-1 [&_ul_ul]:pl-3"
        />
      </div>
    </aside>
  {/if}
</div>
