<!--
	A card that links somewhere. The whole card is clickable.
	<LinkCard title="Quick start" href="/self-hosting/quick-start" description="Run Kunbord on your own server." />
-->
<script lang="ts">
  import { page } from "$app/state";
  import { docsHref } from "#lib/i18n.ts";

  interface Props {
    title: string;
    href: string;
    description?: string;
  }

  let { title, href, description }: Props = $props();
</script>

<div
  class="card relative border-base-300 bg-base-100 p-4 card-border hover:bg-base-200"
>
  <a
    class="flex items-center justify-between gap-2 font-semibold after:absolute after:inset-0"
    href={docsHref(href, page.params.locale)}
  >
    {title}
    <span aria-hidden="true">→</span>
  </a>
  {#if description}
    <p class="mt-1 text-sm text-base-content/70">{description}</p>
  {/if}
</div>
