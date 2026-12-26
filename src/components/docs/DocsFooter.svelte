<!-- Credits, links and business details at the bottom of every page. -->
<script lang="ts">
  import {
    company,
    license,
    maintainer,
    privacy,
    repository,
  } from "#lib/footer.ts";
  import { defaultLocale, docsHref, type Locale } from "#lib/i18n.ts";
  import { ui } from "#lib/ui.ts";

  let { locale }: { locale: Locale } = $props();

  const texts = $derived(ui(locale));

  const links = $derived([
    { href: repository, label: "GitHub" },
    // A text file, not a page of the app, so the browser loads it instead of the router.
    {
      href: locale === defaultLocale ? "/llms.txt" : `/${locale}/llms.txt`,
      label: "llms.txt",
      reload: true,
    },
    { href: docsHref(privacy, locale), label: texts.privacy },
  ]);
</script>

<footer class="border-t border-base-300 bg-base-200 text-sm">
  <div
    class="mx-auto flex max-w-7xl flex-col gap-4 p-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
  >
    <p>
      {texts.madeBy}
      <a class="link" href={maintainer.href}>{maintainer.name}</a>
      ·
      <a class="link" href={license}>{texts.license}</a>
    </p>
    <nav aria-label={texts.footerLinks}>
      <ul class="flex flex-wrap gap-x-6 gap-y-1">
        {#each links as { href, label, reload } (href)}
          <li>
            <a
              class="link inline-block py-1 link-hover"
              {href}
              data-sveltekit-reload={reload || undefined}>{label}</a
            >
          </li>
        {/each}
      </ul>
    </nav>
    <address class="w-full not-italic">
      <ul class="flex flex-wrap gap-x-6 gap-y-1">
        <li class="py-1">
          {texts.orgNumber}
          <a class="link" href={company.registerHref[locale]}
            >{company.orgNumber}</a
          >
          ({company.register})
        </li>
        <li class="py-1">{company.address}, {texts.country}</li>
        <li>
          <a class="link inline-block py-1" href="mailto:{company.email}"
            >{company.email}</a
          >
        </li>
        <li class="py-1">{texts.notVatRegistered}</li>
      </ul>
    </address>
  </div>
</footer>
