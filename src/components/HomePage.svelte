<script lang="ts">
  import { page } from "$app/state";
  import type { LucideIcon } from "@lucide/svelte";
  import Archive from "@lucide/svelte/icons/archive";
  import ArrowDown from "@lucide/svelte/icons/arrow-down";
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import BookOpenText from "@lucide/svelte/icons/book-open-text";
  import Eye from "@lucide/svelte/icons/eye";
  import FileLock from "@lucide/svelte/icons/file-lock";
  import GitBranch from "@lucide/svelte/icons/git-branch";
  import KeyRound from "@lucide/svelte/icons/key-round";
  import LockKeyhole from "@lucide/svelte/icons/lock-keyhole";
  import Sparkles from "@lucide/svelte/icons/sparkles";
  import TrainFront from "@lucide/svelte/icons/train-front";
  import UserRoundPlus from "@lucide/svelte/icons/user-round-plus";
  import Users from "@lucide/svelte/icons/users";
  import WandSparkles from "@lucide/svelte/icons/wand-sparkles";
  import Wifi from "@lucide/svelte/icons/wifi";
  import type { Picture } from "@sveltejs/enhanced-img";
  import { license, maintainer, repository } from "#lib/footer.ts";
  import { defaultLocale, docsHref } from "#lib/i18n.ts";
  import { en } from "#lib/translations/english.ts";
  import type {
    IHomeBoardColumn,
    IHomeCollabCard,
  } from "#lib/translations/ITranslations.ts";
  // Desktop hero images (from 1024px up) and the phone and tablet versions (below 1024px).
  import heroLight from "#lib/marketing-assets/kunbord-marketing-10.09.26.png?enhanced&w=800;1200;1600";
  import heroDark from "#lib/marketing-assets/kunbord-marketing-dark-10.09.26.png?enhanced&w=800;1200;1600";
  import heroLightPhone from "#lib/marketing-assets/kunbord-marketing-10.09.26.png?enhanced&w=600;900";
  import heroDarkPhone from "#lib/marketing-assets/kunbord-marketing-dark-10.09.26.png?enhanced&w=600;900";
  import creatorPortrait from "#lib/marketing-assets/creator-portrait.jpg?enhanced";
  import showcaseRoles from "#lib/marketing-assets/showcase-roles.png?enhanced";
  import showcaseInvites from "#lib/marketing-assets/showcase-workspace-invite.png?enhanced";
  import showcaseAssign from "#lib/marketing-assets/showcase-assign.png?enhanced";
  import showcaseNotifications from "#lib/marketing-assets/showcase-notifications.png?enhanced";
  import showcaseActivityLog from "#lib/marketing-assets/showcase-activity-log.png?enhanced";
  import Seo from "./Seo.svelte";

  const t = en.home;

  /** The only service Kunbord can connect to a model through. */
  const AI_GATEWAY_URL = "https://neon.com/docs/ai-gateway/overview";
  const AI_MODELS_URL = `${AI_GATEWAY_URL}#available-models`;

  const RAILWAY_DEPLOY_URL = "https://railway.com/deploy/kunbord";

  const SECURITY_URL = `${repository}/blob/HEAD/SECURITY.md#what-kunbord-protects-and-what-it-doesnt`;

  const QUICK_START = docsHref("/self-hosting/quick-start", defaultLocale);
  const CONNECT_AI = docsHref(
    "/connecting-services/connecting-neon-ai",
    defaultLocale,
  );
  const DATA_RETENTION = docsHref(
    "/self-hosting/data-retention",
    defaultLocale,
  );

  interface FeatureCard {
    text: IHomeCollabCard;
    Icon: LucideIcon;
  }

  // Where the app has a symbol for the feature, this is the same one.
  const collabCards: FeatureCard[] = [
    { text: t.collab.shared, Icon: Users },
    { text: t.collab.invite, Icon: UserRoundPlus },
    { text: t.collab.archive, Icon: Archive },
    // The app's live-status badge uses Wifi too.
    { text: t.collab.realtime, Icon: Wifi },
  ];
  // The envelope, from the outermost key to the content it locks.
  const envelopeSteps: FeatureCard[] = [
    { text: t.security.steps.masterKey, Icon: KeyRound },
    { text: t.security.steps.dataKeys, Icon: LockKeyhole },
    { text: t.security.steps.content, Icon: FileLock },
  ];
  const aiCards: FeatureCard[] = [
    { text: t.ai.suggestions, Icon: Sparkles },
    { text: t.ai.drafts, Icon: WandSparkles },
    { text: t.ai.context, Icon: Eye },
  ];

  const showcase = [
    { text: t.showcase.tabs.roles, image: showcaseRoles },
    { text: t.showcase.tabs.invites, image: showcaseInvites },
    { text: t.showcase.tabs.assign, image: showcaseAssign },
    { text: t.showcase.tabs.notifications, image: showcaseNotifications },
    { text: t.showcase.tabs.activityLog, image: showcaseActivityLog },
  ];

  // Gives search engines the site's name, and tells them what Kunbord is.
  const home = $derived(`${page.url.origin}/`);
  const structuredData = $derived({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "Kunbord", url: home },
      {
        "@type": "SoftwareApplication",
        name: "Kunbord",
        url: home,
        description: t.meta.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        license,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: {
          "@type": "Organization",
          name: maintainer.name,
          url: maintainer.href,
        },
      },
    ],
  });

  let activeTab = $state(0);
  const tabButtons: HTMLButtonElement[] = $state([]);

  // ARIA tabs pattern: only the selected tab is in the Tab order, and the arrow keys, Home and End move between tabs.
  function onTabKeydown(event: KeyboardEvent) {
    const last = showcase.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: activeTab === last ? 0 : activeTab + 1,
      ArrowLeft: activeTab === 0 ? last : activeTab - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    activeTab = next;
    tabButtons[next]?.focus();
  }
</script>

<Seo
  title={t.meta.title}
  description={t.meta.description}
  locale={defaultLocale}
/>

<svelte:head>
  {@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

{#snippet eyebrow(text: string)}
  <p class="text-sm tracking-[0.14em] text-base-content uppercase">{text}</p>
{/snippet}

{#snippet heroPair(phone: Picture, desktop: Picture)}
  <!-- Only the size that matches the screen is downloaded: the CSS hides the other one. -->
  <div class="shot-small">
    <enhanced:img
      src={phone}
      alt={t.hero.screenshotAlt}
      sizes="(min-width: 48rem) min(100vw, 72rem), 190vw"
      loading="lazy"
      decoding="async"
      class="block h-auto w-[190%] max-w-none md:w-full"
    />
  </div>
  <div class="shot-large">
    <enhanced:img
      src={desktop}
      alt={t.hero.screenshotAlt}
      sizes="min(100vw, 72rem)"
      loading="lazy"
      decoding="async"
      class="block h-auto w-full"
    />
  </div>
{/snippet}

<!-- A column from a Kunbord board: a coloured border, and cards in two alternating tints. -->
{#snippet boardColumn(column: IHomeBoardColumn, color: string)}
  <div class={["board-column rounded-box card-body border p-1.5 ", color]}>
    <div class="mx-2.5 border-b border-base-300 pt-2.5 pb-3">
      <h3 class="text-xl font-bold tracking-tight">{column.title}</h3>
      <p class="text-sm text-base-content/70">{column.subtitle}</p>
    </div>
    <ul class="mt-3 flex flex-col gap-0.5">
      {#each column.items as { title, description } (title)}
        <li class="rounded-md px-4 py-3.5">
          <p class="font-semibold">{title}</p>
          <p class="mt-1 text-sm leading-relaxed text-base-content/80">
            {description}
          </p>
        </li>
      {/each}
    </ul>
  </div>
{/snippet}

{#snippet featureCard({ text, Icon }: FeatureCard)}
  <!-- The last card fills the row when it would be alone in it. -->
  <div
    class="grid grid-cols-[auto_1fr] content-start gap-x-3 gap-y-2 rounded-box border border-base-300 p-6 md:last:odd:col-span-2"
  >
    <Icon class="mt-1 size-5" />
    <h3 class="text-lg font-bold tracking-tight">{text.title}</h3>
    <p class="col-start-2 max-w-[60ch] leading-relaxed text-base-content/70">
      {text.description}
    </p>
  </div>
{/snippet}
{#snippet docsButtonLink(
  href: string,
  btnText: string,
  variant: "outline" | "default",
  Icons?: LucideIcon[],
)}
  <a
    {href}
    class={[
      `${
        variant === "outline"
          ? "btn h-auto min-h-(--size) max-w-full py-1 btn-outline"
          : "btn h-auto min-h-(--size) max-w-full py-1 [--btn-color:var(--color-base-content)] [--btn-fg:var(--color-base-100)]"
      }`,
    ]}
  >
    {btnText}
    {#if Icons && Icons.length > 0}
      {#each Icons as Icon}
        <Icon class="ms-2" />
      {/each}
    {/if}
  </a>
{/snippet}
<main id="main-content" class="w-full bg-base-100 text-base-content">
  <!-- ── Hero ── -->
  <section class="overflow-hidden">
    <div class="mx-auto max-w-4xl px-6 pt-14 md:px-8 md:pt-20 lg:pt-24">
      <div class="flex flex-col gap-5 md:gap-6">
        <h1
          class="max-w-[20ch] text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {t.hero.heading}
        </h1>
        <p
          class="max-w-[46ch] text-lg leading-relaxed font-light text-base-content/70 md:text-xl"
        >
          {t.hero.subtitle}
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-4 pt-10 md:px-8 md:pt-14">
      <div class="relative overflow-hidden">
        <div
          class="overflow-hidden rounded-box border border-base-300 bg-base-200 shadow-lg"
        >
          <!-- Light and dark captures; the CSS below picks one. -->
          <div class="shot-dark">
            {@render heroPair(heroDarkPhone, heroDark)}
          </div>
          <div class="shot-light">
            {@render heroPair(heroLightPhone, heroLight)}
          </div>
        </div>
        <div
          class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-base-100 to-transparent md:h-28"
          aria-hidden="true"
        ></div>
      </div>
    </div>
  </section>

  <!-- ── Open source ── -->
  <section aria-labelledby="open-source-heading">
    <div
      class="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 md:gap-12 md:px-8 md:py-20"
    >
      <div class="flex flex-col gap-3">
        {@render eyebrow(t.openSource.eyebrow)}
        <h2
          id="open-source-heading"
          class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
        >
          {t.openSource.heading}
        </h2>
        <p
          class="max-w-[48ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
        >
          {t.openSource.subtitle}
        </p>
        <div class="flex items-start justify-between gap-4">
          <h2
            id="docs-heading"
            class="text-xl font-bold tracking-tight text-balance"
          >
            {t.docs.heading}
          </h2>
        </div>

        <div class="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
          {@render docsButtonLink(
            QUICK_START,
            t.openSource.quickStart,
            "default",
            [BookOpenText],
          )}
          {@render docsButtonLink(
            RAILWAY_DEPLOY_URL,
            t.docs.railwayLink,
            "outline",
            [TrainFront, ArrowUpRight],
          )}

          {@render docsButtonLink(
            repository,
            t.openSource.codeLink,
            "outline",
            [GitBranch, ArrowUpRight],
          )}
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2 md:gap-6">
        {@render boardColumn(t.openSource.bring, "board-orange")}
        {@render boardColumn(t.openSource.starts, "board-green")}
      </div>
    </div>
  </section>

  <!-- ── Collaboration ── -->
  <section aria-labelledby="collab-heading" class="border-t border-base-300">
    <div
      class="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 md:gap-12 md:px-8 md:py-20"
    >
      <div class="flex flex-col gap-3">
        {@render eyebrow(t.collab.eyebrow)}
        <h2
          id="collab-heading"
          class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
        >
          {t.collab.heading}
        </h2>
        <p
          class="max-w-[48ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
        >
          {t.collab.subtitle}
        </p>
      </div>

      <div class="grid gap-4 md:grid-cols-2 md:gap-6">
        {#each collabCards as card (card.text.title)}
          {@render featureCard(card)}
        {/each}
      </div>
    </div>
  </section>

  <!-- ── Encryption ── -->
  <section aria-labelledby="security-heading" class="border-t border-base-300">
    <div
      class="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 md:gap-12 md:px-8 md:py-20"
    >
      <div class="flex flex-col gap-3">
        {@render eyebrow(t.security.eyebrow)}
        <h2
          id="security-heading"
          class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
        >
          {t.security.heading}
        </h2>
        <p
          class="max-w-[52ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
        >
          {t.security.subtitle}
        </p>
      </div>

      <!-- Each key locks the next step. The arrow sits in the gap before a step: above it on phones, to its left from md up. -->
      <ol aria-label={t.security.stepsLabel} class="grid gap-8 md:grid-cols-3">
        {#each envelopeSteps as { text, Icon }, index (text.title)}
          <li
            class="relative grid grid-cols-[auto_1fr] content-start gap-x-3 gap-y-2 rounded-box border border-base-300 bg-base-200 p-5"
          >
            {#if index > 0}
              <span
                class="absolute -top-6.5 left-1/2 -translate-x-1/2 text-base-content/50 md:top-1/2 md:-left-6.5 md:translate-x-0 md:-translate-y-1/2"
                aria-hidden="true"
              >
                <ArrowDown class="size-5 md:-rotate-90" />
              </span>
            {/if}
            <Icon class="mt-0.5 size-5" />
            <h3 class="font-bold tracking-tight">{text.title}</h3>
            <p class="col-start-2 text-sm leading-relaxed text-base-content/70">
              {text.description}
            </p>
          </li>
        {/each}
      </ol>

      <div class="flex flex-col items-start gap-5">
        <div class="grid w-full gap-4 md:grid-cols-2 md:gap-6">
          {@render boardColumn(t.security.encrypted, "board-green")}
          {@render boardColumn(t.security.notCovered, "board-orange")}
        </div>
        <a
          class="link inline-flex items-center gap-1 text-sm font-semibold"
          href={SECURITY_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t.security.detailsLink}<ArrowUpRight class="size-4" />
        </a>
      </div>
    </div>
  </section>

  <!-- ── Automatic deletion ── -->
  <section aria-labelledby="retention-heading" class="border-t border-base-300">
    <div
      class="mx-auto flex max-w-4xl flex-col items-start gap-3 px-6 py-16 md:px-8 md:py-20"
    >
      {@render eyebrow(t.retention.eyebrow)}
      <h2
        id="retention-heading"
        class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
      >
        {t.retention.heading}
      </h2>
      <p
        class="max-w-[52ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
      >
        {t.retention.subtitle}
      </p>
      <a class="link mt-2 text-sm font-semibold" href={DATA_RETENTION}>
        {t.retention.detailsLink}
      </a>
    </div>
  </section>

  <!-- ── AI ── -->
  <section aria-labelledby="ai-heading" class="border-t border-base-300">
    <div
      class="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 md:gap-12 md:px-8 md:py-20"
    >
      <div class="flex flex-col gap-3">
        {@render eyebrow(t.ai.eyebrow)}
        <h2
          id="ai-heading"
          class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
        >
          {t.ai.heading}
        </h2>
        <p
          class="max-w-[52ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
        >
          {t.ai.subtitle}
        </p>
      </div>

      <div class="flex flex-col gap-3">
        <div class="grid gap-4 md:grid-cols-2 md:gap-6">
          {#each aiCards as card (card.text.title)}
            {@render featureCard(card)}
          {/each}
        </div>
        <p class="text-xs leading-relaxed text-base-content/70">
          * {t.ai.caveat}
        </p>
      </div>

      <div class="rounded-box border border-base-300 bg-base-200 p-6 md:p-8">
        <div class="flex flex-col gap-3">
          <p
            class="text-xs font-semibold tracking-[0.14em] text-base-content/60 uppercase"
          >
            {t.ai.model.label}
          </p>
          <p class="max-w-[62ch] leading-relaxed text-base-content/70">
            {t.ai.model.body}
          </p>
          <div class="flex flex-wrap gap-3 text-sm font-semibold md:gap-5">
            <a class="link" href={CONNECT_AI}>{t.ai.model.connectLink}</a>
            <a
              class="link inline-flex items-center gap-1"
              href={AI_GATEWAY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.ai.model.gatewayLink}<ArrowUpRight class="size-4" />
            </a>
            <a
              class="link inline-flex items-center gap-1"
              href={AI_MODELS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.ai.model.modelsLink}<ArrowUpRight class="size-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── Feature showcase ── -->
  <section
    id="demo"
    aria-labelledby="showcase-heading"
    class="scroll-mt-8 border-t border-base-300"
  >
    <div
      class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:gap-10 md:px-8 md:py-20"
    >
      <div class="flex flex-col gap-3">
        {@render eyebrow(t.showcase.eyebrow)}
        <h2
          id="showcase-heading"
          class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
        >
          {t.showcase.heading}
        </h2>
        <p class="text-base font-light text-base-content/70 md:text-lg">
          {t.showcase.subtitle}
        </p>
      </div>

      <div>
        <div
          role="tablist"
          aria-label={t.showcase.heading}
          class="tabs tabs-border flex-nowrap overflow-x-auto"
          tabindex="-1"
          onkeydown={onTabKeydown}
        >
          {#each showcase as item, index (index)}
            <button
              bind:this={tabButtons[index]}
              type="button"
              role="tab"
              id="showcase-tab-{index}"
              aria-selected={activeTab === index}
              aria-controls="showcase-panel-{index}"
              tabindex={activeTab === index ? 0 : -1}
              class={[
                "tab whitespace-nowrap",
                activeTab === index && "tab-active",
              ]}
              onclick={() => (activeTab = index)}
            >
              {item.text.tab}
            </button>
          {/each}
        </div>

        <!-- Every panel is in the page, including the hidden ones, so that search engines can read them. -->
        {#each showcase as { text, image }, index (index)}
          <div
            id="showcase-panel-{index}"
            role="tabpanel"
            aria-labelledby="showcase-tab-{index}"
            class="mt-6 flex flex-col gap-5"
            hidden={activeTab !== index}
          >
            <div class="flex max-w-[60ch] flex-col gap-2">
              <h3 class="text-lg font-bold tracking-[-0.01em] md:text-xl">
                {text.title}
              </h3>
              <p class="leading-relaxed text-base-content/70">
                {text.description}
              </p>
            </div>
            <div
              class="aspect-16/9.5 overflow-hidden rounded-box border border-base-300 bg-base-200 [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_picture]:block [&_picture]:h-full"
            >
              <enhanced:img
                src={image}
                alt={text.alt}
                sizes="(min-width: 72rem) 68rem, calc(100vw - 3rem)"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ── Creator ── -->
  <section aria-labelledby="creator-heading" class="border-t border-base-300">
    <div class="mx-auto max-w-4xl px-6 py-16 md:px-8 md:py-20">
      <!-- The portrait spans the three text rows on the right from md up. -->
      <div class="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-x-10 md:gap-y-5">
        <div class="max-w-56 md:row-span-3 md:max-w-none">
          <div
            class="aspect-3/4 overflow-hidden rounded-box border border-base-300 bg-base-200 [&_img]:h-full [&_img]:w-full [&_img]:object-cover [&_picture]:block [&_picture]:h-full"
          >
            <enhanced:img
              src={creatorPortrait}
              alt={t.creator.portraitAlt}
              sizes="(min-width: 768px) 280px, 224px"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="flex flex-col gap-3">
          {@render eyebrow(t.creator.eyebrow)}
          <h2
            id="creator-heading"
            class="text-2xl font-bold tracking-[-0.02em] md:text-3xl"
          >
            {t.creator.heading}
          </h2>
          <p class="text-sm text-base-content/70">{t.creator.companyNote}</p>
        </div>

        <p
          class="max-w-[52ch] text-base leading-relaxed font-light text-base-content/70 md:text-lg"
        >
          {t.creator.about}
        </p>

        <div class="flex flex-col items-start gap-3">
          <p class="max-w-[52ch] text-sm leading-relaxed">
            {t.creator.commitment}
          </p>
          <a
            class="link inline-flex items-center gap-1 text-sm font-semibold"
            href={maintainer.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.creator.websiteLink}<ArrowUpRight class="size-4" />
          </a>
        </div>
      </div>
    </div>
  </section>
</main>

<style>
  /* The colours of the In Progress and Completed columns in the app. Each theme sets color-scheme. */
  .board-orange {
    --board-border: light-dark(#f6ceac, #5c3413);
    --board-card: light-dark(#fef7f2, #16100c);
    --board-card-alt: light-dark(#fcf0e4, #24170e);
  }
  .board-green {
    --board-border: light-dark(#b0ecca, #165231);
    --board-card: light-dark(#f2fcf6, #0b1511);
    --board-card-alt: light-dark(#e6f9ee, #0d2017);
  }
  .board-column {
    border-color: var(--board-border);
  }
  .board-column li {
    background: var(--board-card);
  }
  .board-column li:nth-child(even) {
    background: var(--board-card-alt);
  }
  /* Hero screenshot: the theme picker sets data-theme, and without one the system setting decides. */
  .shot-dark {
    display: none;
  }
  :global([data-theme="black"]) .shot-light {
    display: none;
  }
  :global([data-theme="black"]) .shot-dark {
    display: block;
  }
  @media (prefers-color-scheme: dark) {
    :global(:root:not([data-theme])) .shot-light {
      display: none;
    }
    :global(:root:not([data-theme])) .shot-dark {
      display: block;
    }
  }
  /* Phone and tablet get the smaller image below the lg breakpoint (1024px). */
  .shot-large {
    display: none;
  }
  @media (min-width: 64rem) {
    .shot-small {
      display: none;
    }
    .shot-large {
      display: block;
    }
  }
</style>
