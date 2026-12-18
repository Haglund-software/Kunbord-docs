import type { Plugin } from 'vite';

const names = ['Badge', 'Callout', 'CardGrid', 'LinkCard', 'Steps', 'Tab', 'Tabs'];

/** Adds the imports for the shared components an .mdx page uses. Must come before mdsvex. */
export function mdx_auto_import(): Plugin {
	return {
		name: 'mdx-auto-import',
		enforce: 'pre',
		transform(code, id) {
			if (!id.endsWith('.mdx')) return;

			const used = names.filter((name) => new RegExp(`<${name}[\\s/>]`).test(code));
			if (!used.length) return;

			const line = `import { ${used.join(', ')} } from '/src/components/mdx/index';`;
			// mdsvex writes the page script on the same line as the end of its module script.
			const script = /(?<=^|<\/script>)<script(?![^>]*\bmodule\b)[^>]*>/m;
			if (script.test(code)) {
				return { code: code.replace(script, (tag) => `${tag}\n${line}`), map: null };
			}

			const frontmatter = /^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(code)?.[0] ?? '';
			return {
				code: `${frontmatter}\n<script>\n${line}\n</script>\n\n${code.slice(frontmatter.length)}`,
				map: null
			};
		}
	};
}
