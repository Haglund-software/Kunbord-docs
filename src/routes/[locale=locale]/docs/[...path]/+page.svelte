<script lang="ts">
  import FileText from "@lucide/svelte/icons/file-text";
  import SquarePen from "@lucide/svelte/icons/square-pen";
  import Toc from "@mdsvex/plugin-toc/Toc.svelte";
  import { page } from "$app/state";
  import Pager from "../../../../components/docs/Pager.svelte";
  import UntranslatedNotice from "../../../../components/docs/UntranslatedNotice.svelte";
  import Seo from "../../../../components/Seo.svelte";
  import { markdownHref } from "#lib/docs.ts";
  import { editHref } from "#lib/footer.ts";
  import { ui } from "#lib/ui.ts";
  import type { PageProps } from "./$types";

  let { data, params }: PageProps = $props();

  const texts = $derived(ui(params.locale));
  const tocLabel = $derived(texts.onThisPage);
  const markdown = $derived(markdownHref(page.url.pathname));

  const untranslated = $derived(data.locale !== params.locale);
</script>

<Seo
  title={data.metadata.title}
  description={data.metadata.description}
  locale={data.locale}
  translations={data.translations}
  noindex={untranslated || data.metadata.unlisted}
/>

<svelte:head>
  <link rel="alternate" type="text/markdown" href={markdown} />
</svelte:head>

<div class="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] mb-6">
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
    <!-- An untranslated page edits the file it shows, in the default language. The Markdown
    files are not pages of the app, so the browser loads them instead of the router. -->
    <ul
      class="justify-end mt-4 mb-0 flex max-w-[80ch] gap-5 flex-wrap px-4 text-sm text-base-content/70"
    >
      <li>
        <a
          class="link inline-flex items-center gap-1.5 py-1 link-hover"
          href={editHref(data.targetPath)}
        >
          <SquarePen class="size-4" aria-hidden="true" />{texts.editPage}
        </a>
      </li>
      <li>
        <a
          class="link inline-flex items-center gap-1.5 py-1 link-hover"
          href={markdown}
          type="text/markdown"
          data-sveltekit-reload
        >
          <FileText class="size-4" aria-hidden="true" />{texts.viewMarkdown}
        </a>
      </li>
    </ul>
    <div class="divider"></div>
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
