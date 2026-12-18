<!-- Replaces Markdown links, adding the page language to root-relative URLs. -->
<script lang="ts">
import type { HTMLAnchorAttributes } from 'svelte/elements';
import { page } from '$app/state';
import { localizeHref } from '#lib/i18n.ts';

let { href, children, ...rest }: HTMLAnchorAttributes = $props();
</script>

<a {...rest} href={href ? localizeHref(href, page.params.locale) : href}>{@render children?.()}</a>
