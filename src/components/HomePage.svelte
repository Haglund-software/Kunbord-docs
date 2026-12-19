<script lang="ts">
import { en } from '#lib/translations/english.ts';
import { defaultLocale } from '#lib/i18n.ts';
import type { IHomeCollabCard } from '#lib/translations/ITranslations.ts';
import type { Picture } from '@sveltejs/enhanced-img';
// Desktop hero images (from 1024px up) and the phone and tablet versions (below 1024px).
import heroLight from '#lib/marketing-assets/kunbord-marketing-10.09.26.png?enhanced&w=800;1200;1600';
import heroDark from '#lib/marketing-assets/kunbord-marketing-dark-10.09.26.png?enhanced&w=800;1200;1600';
import heroLightPhone from '#lib/marketing-assets/kunbord-marketing-10.09.26.png?enhanced&w=600;900';
import heroDarkPhone from '#lib/marketing-assets/kunbord-marketing-dark-10.09.26.png?enhanced&w=600;900';
import creatorPortrait from '#lib/marketing-assets/creator-portrait.jpg?enhanced';
import showcaseRoles from '#lib/marketing-assets/showcase-roles.png?enhanced';
import showcaseInvites from '#lib/marketing-assets/showcase-workspace-invite.png?enhanced';
import showcaseAssign from '#lib/marketing-assets/showcase-assign.png?enhanced';
import showcaseNotifications from '#lib/marketing-assets/showcase-notifications.png?enhanced';
import showcaseActivityLog from '#lib/marketing-assets/showcase-activity-log.png?enhanced';

const t = en.home;

const COMPANY_WEBSITE = 'https://www.haglundsoftware.no';
/** Neon AI Gateway's page for the model Kunbord uses (it names Databricks as the provider). */
const AI_MODEL_URL = 'https://neon.com/docs/ai-gateway/models/qwen35-122b-a10b';
/** The model's official open-weights repository. */
const AI_WEIGHTS_URL = 'https://huggingface.co/Qwen/Qwen3.5-122B-A10B';

const collabCards = [t.collab.shared, t.collab.invite, t.collab.archive, t.collab.ux];
const aiCards = [t.ai.suggestions, t.ai.drafts, t.ai.context];

const showcase = [
	{ text: t.showcase.tabs.roles, image: showcaseRoles },
	{ text: t.showcase.tabs.invites, image: showcaseInvites },
	{ text: t.showcase.tabs.assign, image: showcaseAssign },
	{ text: t.showcase.tabs.notifications, image: showcaseNotifications },
	{ text: t.showcase.tabs.activityLog, image: showcaseActivityLog }
];

let activeTab = $state(0);
const active = $derived(showcase[activeTab]);
</script>

<svelte:head>
	<title>Kunbord</title>
	<meta name="description" content={t.hero.subtitle}>
</svelte:head>

{#snippet eyebrow(text: string)}
	<p class="text-xs font-semibold tracking-[0.14em] text-base-content/60 uppercase">{text}</p>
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

{#snippet featureCard(card: IHomeCollabCard)}
	<div class="card card-border">
		<div class="card-body gap-4 p-6 md:p-8">
			<h3 class="text-lg font-bold tracking-tight">{card.title}</h3>
			<p class="text-sm leading-relaxed text-base-content/70">{card.description}</p>
		</div>
	</div>
{/snippet}

<main class="min-h-dvh w-full bg-base-100 text-base-content">
	<!-- ── Top bar: the link to the docs, which are served from the same app ── -->
	<header class="border-b border-base-300">
		<nav
			class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 md:px-8"
			aria-label="Main"
		>
			<span class="text-lg font-extrabold tracking-tight">Kunbord</span>
			<a class="btn btn-ghost btn-sm" href="/{defaultLocale}">Documentation</a>
		</nav>
	</header>

	<!-- ── Hero ── -->
	<section class="overflow-hidden">
		<div class="mx-auto max-w-4xl px-6 pt-14 md:px-8 md:pt-20 lg:pt-24">
			<div class="flex flex-col gap-5 md:gap-6">
				<h1
					class="max-w-[20ch] text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
				>
					{t.hero.heading}
				</h1>
				<p class="max-w-[46ch] text-lg leading-relaxed font-light text-base-content/70 md:text-xl">
					{t.hero.subtitle}
				</p>
			</div>
		</div>

		<div class="mx-auto max-w-6xl px-4 pt-10 md:px-8 md:pt-14">
			<div class="relative overflow-hidden">
				<div class="overflow-hidden rounded-box border border-base-300 bg-base-200 shadow-lg">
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

	<!-- ── Collaboration ── -->
	<section class="border-t border-base-300">
		<div class="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 md:gap-12 md:px-8 md:py-20">
			<div class="flex flex-col gap-3">
				{@render eyebrow(t.collab.eyebrow)}
				<h2 class="text-2xl font-bold tracking-[-0.02em] md:text-3xl">{t.collab.heading}</h2>
				<p
					class="max-w-[48ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
				>
					{t.collab.subtitle}
				</p>
			</div>

			<div class="grid gap-4 md:grid-cols-2 md:gap-6">
				{#each collabCards as card (card.title)}
					{@render featureCard(card)}
				{/each}
			</div>
		</div>
	</section>

	<!-- ── AI ── -->
	<section aria-labelledby="ai-heading" class="border-t border-base-300">
		<div class="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16 md:gap-12 md:px-8 md:py-20">
			<div class="flex flex-col gap-3">
				{@render eyebrow(t.ai.eyebrow)}
				<h2 id="ai-heading" class="text-3xl leading-tight font-bold tracking-[-0.02em] md:text-4xl">
					{t.ai.headingBefore}<span class="rounded-md bg-info px-2 font-extrabold text-info-content"
						>{t.ai.headingHighlight}</span
					>
				</h2>
				<p
					class="max-w-[52ch] text-base font-light leading-relaxed text-base-content/70 md:text-lg"
				>
					{t.ai.subtitle}
				</p>
			</div>

			<div class="flex flex-col gap-3">
				<div class="grid gap-4 md:grid-cols-2 md:gap-6">
					{#each aiCards as card (card.title)}
						{@render featureCard(card)}
					{/each}
				</div>
				<p class="text-xs leading-relaxed text-base-content/70">* {t.ai.caveat}</p>
			</div>

			<div class="rounded-box border border-base-300 bg-base-200 p-6 md:p-8">
				<div class="flex flex-col gap-3">
					<p class="text-xs font-semibold tracking-[0.14em] text-base-content/60 uppercase">
						{t.ai.model.label}
					</p>
					<p class="max-w-[62ch] leading-relaxed text-base-content/70">{t.ai.model.body}</p>
					<div class="flex flex-wrap gap-3 text-sm font-semibold md:gap-5">
						<a
							class="link inline-flex items-center gap-1"
							href={AI_MODEL_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t.ai.model.modelLink}<span aria-hidden="true">↗</span>
						</a>
						<a
							class="link inline-flex items-center gap-1"
							href={AI_WEIGHTS_URL}
							target="_blank"
							rel="noopener noreferrer"
						>
							{t.ai.model.weightsLink}<span aria-hidden="true">↗</span>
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
		<div class="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:gap-10 md:px-8 md:py-20">
			<div class="flex flex-col gap-3">
				{@render eyebrow(t.showcase.eyebrow)}
				<h2 id="showcase-heading" class="text-2xl font-bold tracking-[-0.02em] md:text-3xl">
					{t.showcase.heading}
				</h2>
				<p class="text-base font-light text-base-content/70 md:text-lg">{t.showcase.subtitle}</p>
			</div>

			<div>
				<div
					role="tablist"
					aria-label={t.showcase.heading}
					class="tabs tabs-border flex-nowrap overflow-x-auto"
				>
					{#each showcase as item, index (index)}
						<button
							type="button"
							role="tab"
							id="showcase-tab-{index}"
							aria-selected={activeTab === index}
							aria-controls="showcase-panel"
							class={['tab whitespace-nowrap', activeTab === index && 'tab-active']}
							onclick={() => (activeTab = index)}
						>
							{item.text.tab}
						</button>
					{/each}
				</div>

				<div
					id="showcase-panel"
					role="tabpanel"
					aria-labelledby="showcase-tab-{activeTab}"
					class="mt-6 flex flex-col gap-5"
				>
					<div class="flex max-w-[60ch] flex-col gap-2">
						<h3 class="text-lg font-bold tracking-[-0.01em] md:text-xl">{active.text.title}</h3>
						<p class="leading-relaxed text-base-content/70">{active.text.description}</p>
					</div>
					<div
						class="aspect-16/9.5 overflow-hidden rounded-box border border-base-300 bg-base-200 [&_img]:h-full [&_img]:w-full [&_img]:object-contain [&_picture]:block [&_picture]:h-full"
					>
						<enhanced:img
							src={active.image}
							alt={active.text.alt}
							sizes="(min-width: 72rem) 68rem, calc(100vw - 3rem)"
							loading="lazy"
							decoding="async"
						/>
					</div>
				</div>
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
					<h2 id="creator-heading" class="text-2xl font-bold tracking-[-0.02em] md:text-3xl">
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
					<p class="max-w-[52ch] text-sm leading-relaxed">{t.creator.commitment}</p>
					<a
						class="link inline-flex items-center gap-1 text-sm font-semibold"
						href={COMPANY_WEBSITE}
						target="_blank"
						rel="noopener noreferrer"
					>
						{t.creator.websiteLink}<span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>
		</div>
	</section>
</main>

<style>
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
