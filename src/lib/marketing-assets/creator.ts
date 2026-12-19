import type { Picture } from "./screenshots";

/**
 * The creator portrait on the landing page, cropped to 3:4 by imagetools.
 * Save the photo here as `creator-portrait.jpg`; until it exists the page
 * shows a placeholder, so it still builds.
 */
const portraits = import.meta.glob<Picture>("./creator-portrait.jpg", {
	query: {
		w: "320;480;640",
		aspect: "3:4",
		fit: "cover",
		format: "avif;webp",
		as: "picture",
	},
	eager: true,
	import: "default",
});

export const creatorPortrait: Picture | undefined = Object.values(portraits)[0];

/**
 * The Haglund Software logo next to the section heading. Save it here as
 * `haglund-software-logo.svg`; until it exists the heading shows text only.
 */
const logos = import.meta.glob<string>("./haglund-software-logo.svg", {
	query: "?url",
	import: "default",
	eager: true,
});

export const haglundSoftwareLogoUrl: string | undefined =
	Object.values(logos)[0];
