// Only the keys the landing page (components/pages/index.tsx) reads.
// English is the only language, so there is no locale type.

// ── Home ──────────────────────────────────────────────────────────────────────

export interface IHomeCollabCard {
	title: string;
	description: string;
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
	hero: {
		heading: string;
		subtitle: string;
		/** Alt text for the large hero app screenshot. */
		screenshotAlt: string;
	};
	collab: {
		eyebrow: string;
		heading: string;
		subtitle: string;
		shared: IHomeCollabCard;
		invite: IHomeCollabCard;
		archive: IHomeCollabCard;
		ux: IHomeCollabCard;
	};
	ai: {
		eyebrow: string;
		headingBefore: string;
		/** "AI" in the heading, rendered with the gradient highlight. */
		headingHighlight: string;
		subtitle: string;
		suggestions: IHomeCollabCard;
		drafts: IHomeCollabCard;
		context: IHomeCollabCard;
		/** Which model runs the AI, with links to its public pages. */
		model: {
			label: string;
			body: string;
			modelLink: string;
			weightsLink: string;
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
		/** Shown in the frame until a tab's screenshot exists. */
		placeholder: string;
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
