<!--
	A small label.
	<Badge>Beta</Badge>   <Badge type="success" variant="subtle">New</Badge>
-->
<script lang="ts">
import type { Snippet } from 'svelte';

type Type = 'primary' | 'accent' | 'success' | 'danger' | 'warning' | 'info' | 'secondary';

interface Props {
	type?: Type;
	variant?: 'solid' | 'subtle' | 'outline';
	children?: Snippet;
}

let { type = 'primary', variant = 'subtle', children }: Props = $props();

// Status colours are readable as text in any theme, so they can be soft or outlined.
const status = {
	success: {
		solid: 'badge-success',
		subtle: 'badge-soft badge-success',
		outline: 'badge-outline badge-success'
	},
	danger: {
		solid: 'badge-error',
		subtle: 'badge-soft badge-error',
		outline: 'badge-outline badge-error'
	},
	warning: {
		solid: 'badge-warning',
		subtle: 'badge-soft badge-warning',
		outline: 'badge-outline badge-warning'
	},
	info: {
		solid: 'badge-info',
		subtle: 'badge-soft badge-info',
		outline: 'badge-outline badge-info'
	}
};

// These can be too pale to read as text, so they are filled, and outlines use the text colour.
const brand = (solid: string) => ({ solid, subtle: solid, outline: 'badge-outline' });

const styles: Record<Type, Record<NonNullable<Props['variant']>, string>> = {
	...status,
	primary: brand('badge-primary'),
	secondary: brand('badge-secondary'),
	accent: brand('badge-accent')
};
</script>

<span class={['badge align-middle font-semibold', styles[type][variant]]}>
	{@render children?.()}
</span>
