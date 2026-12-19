/** Matches imagetools `as=picture` output (avoid importing the Vite plugin from client TS). */
export interface Picture {
	sources: Record<string, string>;
	img: { src: string; w: number; h: number };
}

/**
 * Wide hero screenshots: keep the original aspect ratio, larger widths.
 * Named exactly (not `kunbord-marketing-*.png`): every match is resized to
 * each width and format, used or not. Keep in sync with HERO_*_FILE below.
 */
const heroScreenshots = import.meta.glob<Picture>(
	["./kunbord-marketing-10.09.26.png", "./kunbord-marketing-dark-10.09.26.png"],
	{
		query: {
			w: "800;1200;1800;2400",
			fit: "inside",
			format: "avif;webp",
			as: "picture",
		},
		eager: true,
		import: "default",
	},
);

export const ogScreenshot = import.meta.glob<Picture>(
	"./kunbord-marketing-og.png",
	{
		query: {
			w: "600;1200",
			fit: "inside",
			format: "avif;webp",
			as: "picture",
		},
		eager: true,
		import: "default",
	},
);

function findIn(
	source: Record<string, Picture>,
	fileName: string,
): Picture | undefined {
	return Object.entries(source).find(([id]) =>
		id.split("?")[0].endsWith(`/${fileName}`),
	)?.[1];
}

/**
 * Feature showcase screenshots, one per landing-page tab, named
 * `showcase-<tab>.png` (for example `showcase-activity-log.png`). Shown in a
 * 16:10 frame, so capture them at that ratio. A tab without a file shows a
 * placeholder, so the page builds before every capture exists.
 */
const showcaseScreenshots = import.meta.glob<Picture>("./showcase-*.png", {
	query: {
		// Steps sized to the frame (see SIZES in FeatureShowcase): ~640px on
		// phones, 1088px on desktop, then 1.5x/2x desktop screens.
		w: "700;1100;1600;2200",
		fit: "inside",
		format: "avif;webp",
		as: "picture",
	},
	eager: true,
	import: "default",
});

export const SHOWCASE_TABS = [
	"roles",
	"invites",
	"assign",
	"notifications",
	"activityLog",
] as const;

export type ShowcaseTab = (typeof SHOWCASE_TABS)[number];

const SHOWCASE_FILES: Record<ShowcaseTab, string> = {
	roles: "showcase-roles.png",
	invites: "showcase-workspace-invite.png",
	assign: "showcase-assign.png",
	notifications: "showcase-notifications.png",
	activityLog: "showcase-activity-log.png",
};

export function showcasePicture(tab: ShowcaseTab): Picture | undefined {
	return findIn(showcaseScreenshots, SHOWCASE_FILES[tab]);
}

const HERO_LIGHT_FILE = "kunbord-marketing-10.09.26.png";
const HERO_DARK_FILE = "kunbord-marketing-dark-10.09.26.png";

export interface HeroPictures {
	light: Picture;
	/** Undefined until the dark capture exists, so the light hero still builds. */
	dark: Picture | undefined;
}

/**
 * Landing hero in both colour schemes. The browser picks the dark sources
 * from `prefers-color-scheme` during HTML parsing, so no JS runs for the swap.
 */
export function heroPicturesFor(): HeroPictures {
	const light = findIn(heroScreenshots, HERO_LIGHT_FILE);
	if (!light) {
		throw new Error("Missing marketing hero screenshot");
	}
	return { light, dark: findIn(heroScreenshots, HERO_DARK_FILE) };
}

export function ogPictureFor(): Picture {
	const og = findIn(ogScreenshot, "kunbord-marketing-og.png");
	if (!og) {
		throw new Error("Missing marketing Open Graph screenshot");
	}
	return og;
}
