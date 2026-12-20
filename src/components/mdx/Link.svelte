<!-- Replaces Markdown links, pointing root-relative URLs at the docs in the page language. -->
<script lang="ts">
import type { HTMLAnchorAttributes } from 'svelte/elements';
import { page } from '$app/state';
import { docsHref } from '#lib/i18n.ts';

let { href, children, ...rest }: HTMLAnchorAttributes = $props();
</script>

<a {...rest} href={href ? docsHref(href, page.params.locale) : href}>{@render children?.()}</a>
