// Types for the hero images, imported with a width list. enhanced-img's own declaration only
// covers a plain `?enhanced` import. A pattern may contain one `*`, so the list is spelled out.
declare module '*?enhanced&w=800;1200;1600' {
	const value: import('@sveltejs/enhanced-img').Picture;
	export default value;
}

declare module '*?enhanced&w=600;900' {
	const value: import('@sveltejs/enhanced-img').Picture;
	export default value;
}
