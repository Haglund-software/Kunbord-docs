// Only the keys the home page (components/HomePage.svelte) reads.
// English is the only language, so there is no locale type.

// ── Home ──────────────────────────────────────────────────────────────────────

export interface IHomeCollabCard {
	title: string;
	description: string;
}

/** A list drawn like a column on a Kunbord board. */
export interface IHomeBoardColumn {
	title: string;
	subtitle: string;
	items: IHomeCollabCard[];
}

export interface IHomeShowcaseTab {
	/** Short label on the tab itself. */
	tab: string;
	title: string;
	description: string;
	/** Alt text for the tab's screenshot. */
	alt: string;
}

export interface IHome {
	/** What search results, link previews and the browser tab show. */
	meta: {
		title: string;
		description: string;
	};
	hero: {
		heading: string;
		subtitle: string;
		/** Text of the hero's main button, to the quick start in the docs. */
		getStarted: string;
		/** Text of the hero's link to the code on GitHub. */
		codeLink: string;
		/** Alt text for the large hero app screenshot. */
		screenshotAlt: string;
	};
	openSource: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		/** Text of the link to the quick start in the docs. */
		quickStart: string;
		/** Text of the link to the code on GitHub. */
		codeLink: string;
		/** What the reader sets up themselves. */
		bring: IHomeBoardColumn;
		/** What `docker compose up` starts for them. */
		starts: IHomeBoardColumn;
	};
	docs: {
		heading: string;
		/** Text of the link that deploys Kunbord on Railway. */
		railwayLink: string;
	};
	collab: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		shared: IHomeCollabCard;
		invite: IHomeCollabCard;
		archive: IHomeCollabCard;
		realtime: IHomeCollabCard;
	};
	/** How Kunbord encrypts data at rest, and what that leaves out. */
	security: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		/** Accessible name of the list of envelope-encryption steps. */
		stepsLabel: string;
		/** The envelope, from the outermost key to the content it protects. */
		steps: {
			masterKey: IHomeCollabCard;
			dataKeys: IHomeCollabCard;
			content: IHomeCollabCard;
		};
		/** What is encrypted. */
		encrypted: IHomeBoardColumn;
		/** What the encryption doesn't cover. */
		notCovered: IHomeBoardColumn;
		/** Text of the link to the security policy on GitHub. */
		detailsLink: string;
	};
	/** Automatic deletion of old data, and how it helps with the GDPR. */
	retention: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		/** Text of the link to the page about this in the docs. */
		detailsLink: string;
	};
	ai: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		suggestions: IHomeCollabCard;
		drafts: IHomeCollabCard;
		context: IHomeCollabCard;
		/** The reader connects their own model: through which service, with links to its pages. */
		model: {
			label: string;
			body: string;
			/** Text of the link to the page about this in the docs. */
			connectLink: string;
			gatewayLink: string;
			modelsLink: string;
		};
		/** Small print under the feature cards; the page adds the leading "*". */
		caveat: string;
	};
	/** Who makes Kunbord, next to the creator portrait. */
	creator: {
		eyebrow: string;
		heading: string;
		/** The company form, under the heading. */
		companyNote: string;
		about: string;
		commitment: string;
		/** Text of the link to the company website. */
		websiteLink: string;
		portraitAlt: string;
	};
	showcase: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		tabs: {
			roles: IHomeShowcaseTab;
			invites: IHomeShowcaseTab;
			assign: IHomeShowcaseTab;
			notifications: IHomeShowcaseTab;
			activityLog: IHomeShowcaseTab;
		};
	};
}

// ── Root ──────────────────────────────────────────────────────────────────────

export interface ITranslations {
	home: IHome;
}
