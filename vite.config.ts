import tailwindcss from '@tailwindcss/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { page_data } from '@mdsvex/plugin-page-data';
import { external_links } from '@mdsvex/plugin-external-links';
import { toc } from '@mdsvex/plugin-toc';
import { anchors } from '@mdsvex/plugin-anchors';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';
import { mdx_auto_import } from './src/components/mdx/auto-import.ts';

// Railway sets this in builds. On other hosts, set it to your domain, without https://.
const { RAILWAY_PUBLIC_DOMAIN: domain } = loadEnv('production', '.', 'RAILWAY_');

export default defineConfig({
	// content/ is outside src/, so the dev server must be allowed to serve it
	server: { fs: { allow: ['content'] } },
	resolve: { alias: { '@assets': '/content/assets' } },
	plugins: [
		tailwindcss(),
		enhancedImages(),
		mdx_auto_import(),
		mdsvex({
			extensions: ['.svx', '.mdx'],
			components: './src/components/mdx/elements.ts',
			heading_ids: true,
			unwrap_images: true,
			plugins: [code_blocks(), figures(), anchors(), toc(), external_links(), page_data()]
		}),

		sveltekit({
			prerender: {
				entries: ['*', '/en', '/no', '/en/docs', '/no/docs']
			},
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// The address used in canonical links.
			paths: { origin: domain ? `https://${domain}` : undefined },

			// Puts the small stylesheets in the HTML, so only the main one blocks rendering.
			inlineStyleThreshold: 2048,

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter({
				// default options are shown. On some platforms
				// these options are set automatically — see below

				pages: 'build',
				assets: 'build',
				fallback: undefined,
				// Writes .br and .gz files next to each file, for the proxy to serve.
				precompress: true,
				strict: true
			})
		})
	],
	devtools: { apply: 'serve', clientAuth: true, enabled: false }
});
