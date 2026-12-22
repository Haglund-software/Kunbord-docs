<!-- The bar at the top of every page: the logo, and links to the home page and the docs. -->
<script lang="ts">
  import { afterNavigate } from "$app/navigation";
  import { page } from "$app/state";
  import type { NavSection } from "#lib/docs.ts";
  import type { Locale } from "#lib/i18n.ts";
  import docsBlack from "#lib/marketing-assets/docs-black.svg";
  import docsWhite from "#lib/marketing-assets/docs-white.svg";
  import logoBlack from "#lib/marketing-assets/logo-black.svg";
  import logoWhite from "#lib/marketing-assets/logo-white.svg";
  import { ui } from "#lib/ui.ts";
  import { fly } from "svelte/transition";

  let { sections, locale }: { sections: NavSection[]; locale: Locale } =
    $props();

  const texts = $derived(ui(locale));
  const current = $derived(page.url.pathname.replace(/\/$/, "") || "/");

  // Each section links to its first page. The start page's own section is also titled "Home", so it
  // is renamed to tell it apart from the link to the home page.
  const docsLinks = $derived(
    sections.map((section) => ({
      href: section.groups[0].items[0].href,
      label: section.key === "" ? texts.docsOverview : section.title,
    })),
  );

  // Both menus are native popovers: the browser handles Escape, clicks outside and aria-expanded.
  let siteMenu = $state<HTMLElement>();
  let docsMenu = $state<HTMLElement>();

  function closeMenus() {
    docsMenu?.hidePopover?.();
    siteMenu?.hidePopover?.();
  }

  /** Closes the menus when the keyboard focus moves out of the element, so they don't cover the page. */
  function closeOnFocusLeave(
    event: FocusEvent & { currentTarget: HTMLElement },
  ) {
    const next = event.relatedTarget;
    if (next instanceof Node && !event.currentTarget.contains(next))
      closeMenus();
  }

  afterNavigate(closeMenus);

  // A menu left open would keep its popover position when the layout switches.
  $effect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    wide.addEventListener("change", closeMenus);
    return () => wide.removeEventListener("change", closeMenus);
  });
  const onDocs = $derived(
    page.route.id?.startsWith("/[locale=locale]/docs") ?? false,
  );
</script>

{#snippet link(href: string, label: string)}
  <a
    class="aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:underline-offset-4"
    {href}
    aria-current={current === href ? "page" : undefined}
  >
    {label}
  </a>
{/snippet}

<header class="w-full rounded-md bg-base-200 shadow-sm">
  <div
    class="flex min-h-16 items-center justify-between gap-4 px-4 lg:grid lg:grid-cols-[1fr_auto_1fr]"
  >
    <a class="flex items-center justify-self-start rounded-field p-2" href="/">
      <!-- The CSS below shows the logo that matches the theme, and hides the other one. -->
      <img
        class="logo-light h-auto w-40 lg:w-64"
        src={logoBlack}
        alt="Kunbord"
        width="256"
        height="56"
      />
      <img
        class="logo-dark h-auto w-40 lg:w-64"
        src={logoWhite}
        alt="Kunbord"
        width="256"
        height="56"
      />
      {#if onDocs}
        <!-- Set like the logo's own text, with the space in the SVG: no margin needed. Same height
        as the logo, so the baselines line up. -->
        <span
          class="flex shrink-0"
          transition:fly|global={{
            delay: 200,
            x: 0,
            y: -100,
            // duration: 700,
          }}
        >
          <img
            class="logo-light h-[2.1875rem] w-auto lg:h-14"
            src={docsBlack}
            alt="docs"
            width="113"
            height="56"
          />
          <img
            class="logo-dark h-[2.1875rem] w-auto lg:h-14"
            src={docsWhite}
            alt="docs"
            width="113"
            height="56"
          />
        </span>
      {/if}
    </a>

    <nav aria-label={texts.mainMenu} onfocusout={closeOnFocusLeave}>
      <button
        class="btn btn-ghost lg:hidden"
        type="button"
        popovertarget="site-menu"
      >
        {texts.menu}
      </button>
      <ul
        id="site-menu"
        class="site-menu menu lg:menu-horizontal"
        popover="auto"
        bind:this={siteMenu}
      >
        <li>{@render link("/", texts.home)}</li>
        <li onfocusout={closeOnFocusLeave}>
          <!-- A button that opens the list on wide screens, and a heading above it on narrow ones. -->
          <button
            class="docs-button max-lg:hidden"
            type="button"
            popovertarget="docs-menu"
          >
            {texts.docs}
            <span class="docs-arrow" aria-hidden="true">›</span>
          </button>
          <span class="menu-title text-base-content/70 lg:hidden">
            {texts.docs}
          </span>
          <ul
            id="docs-menu"
            class="docs-menu"
            popover="auto"
            aria-label={texts.docs}
            bind:this={docsMenu}
          >
            {#each docsLinks as { href, label } (href)}
              <li>{@render link(href, label)}</li>
            {/each}
          </ul>
        </li>
      </ul>
    </nav>
  </div>
  <p class="px-4 pb-2 text-center text-sm font-semibold text-error">
    {texts.cloudNotice}
  </p>
</header>

<style>
  /* The theme picker sets data-theme, and without one the system setting decides. */
  .logo-dark {
    display: none;
  }
  :global([data-theme="black"]) .logo-light {
    display: none;
  }
  :global([data-theme="black"]) .logo-dark {
    display: block;
  }
  @media (prefers-color-scheme: dark) {
    :global(:root:not([data-theme])) .logo-light {
      display: none;
    }
    :global(:root:not([data-theme])) .logo-dark {
      display: block;
    }
  }

  /* Narrow screens: the whole menu is a popover below the bar, with the docs links listed in it. */
  @media (max-width: 63.99rem) {
    .site-menu {
      position: absolute;
      /* 2.5rem is the bar above this one, CloudBar. */
      inset: 6.75rem 1rem auto auto;
      flex-wrap: nowrap;
      inline-size: min(20rem, 100vw - 2rem);
      max-block-size: calc(100dvh - 7.75rem);
      margin: 0;
      overflow: auto;
      border: 1px solid var(--color-base-300);
      border-radius: var(--radius-box);
      background: var(--color-base-100);
      color: var(--color-base-content);
      box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
    }
    .site-menu:not(:popover-open) {
      display: none;
    }
    .docs-menu {
      display: block;
      inset: auto;
      inline-size: auto;
      margin-block: 0;
      overflow: visible;
      border: 0;
      background: transparent;
      color: inherit;
    }
  }

  /* Wide screens: the menu is part of the bar, and only the docs links are a popover. */
  @media (min-width: 64rem) {
    .site-menu {
      position: static;
      align-items: center;
      margin: 0;
      overflow: visible;
      border: 0;
      background: transparent;
      color: inherit;
    }
    .docs-button {
      anchor-name: --docs-button;
    }
    .docs-arrow {
      rotate: 90deg;
    }
    .docs-menu {
      /* Centred below the bar in browsers without anchor positioning. */
      position: absolute;
      inset: 6.75rem 0 auto;
      block-size: auto;
      inline-size: max-content;
      min-inline-size: 12rem;
      margin: 0 auto;
      padding: 0.5rem;
      border: 1px solid var(--color-base-300);
      border-radius: var(--radius-box);
      background: var(--color-base-100);
      color: var(--color-base-content);
      box-shadow: 0 4px 12px rgb(0 0 0 / 0.15);
    }
    .docs-menu::before {
      display: none;
    }
    @supports (position-area: block-end) {
      .docs-menu {
        position-anchor: --docs-button;
        position-area: block-end span-inline-end;
        position-try-fallbacks: flip-block, flip-inline;
        inset: auto;
        margin: 0.5rem 0 0;
      }
    }
  }
</style>
