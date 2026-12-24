<!-- What search engines, link previews and the browser tab show for a page. -->
<script lang="ts">
  import { page } from "$app/state";
  import { defaultLocale, type Locale } from "#lib/i18n.ts";
  import previewImage from "#lib/marketing-assets/kunbord-marketing-og.png";

  interface Props {
    title?: string;
    description?: string;
    /** The language of the text. */
    locale: Locale;
    /** Every language the page is written in. */
    translations?: Locale[];
    noindex?: boolean;
  }

  let {
    title = "Kunbord",
    description,
    locale,
    translations = [],
    noindex = false,
  }: Props = $props();

  const tabTitle = $derived(
    title.includes("Kunbord") ? title : `${title} – Kunbord`,
  );

  /** The page's full address in a language. The home page has no language in its address. */
  function address(language: Locale) {
    return (
      page.url.origin + page.url.pathname.replace(/^\/[^/]+/, `/${language}`)
    );
  }

  // A page that isn't translated yet points to the original, as its text is in that language.
  const canonical = $derived(address(locale));
  const image = $derived(new URL(previewImage, page.url.href).href);
</script>

<svelte:head>
  <title>{tabTitle}</title>
  <link rel="canonical" href={canonical} />
  {#if noindex}
    <meta name="robots" content="noindex" />
  {:else if translations.length > 1}
    {#each translations as language (language)}
      <link rel="alternate" hreflang={language} href={address(language)} />
    {/each}
    <link rel="alternate" hreflang="x-default" href={address(defaultLocale)} />
  {/if}

  {#if description}
    <meta name="description" content={description} />
    <meta property="og:description" content={description} />
  {/if}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Kunbord" />
  <meta property="og:title" content={title} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={image} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta
    property="og:image:alt"
    content="Encrypted kanban for you and your team, next to a Kunbord board."
  />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
