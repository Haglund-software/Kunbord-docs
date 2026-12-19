import type { ITranslations } from "./ITranslations";

export const en: ITranslations = {
	home: {
		hero: {
			heading: "Encrypted kanban for you and your team.",
			subtitle:
				"Shared workspaces where you assign work and stay in the loop.",
			screenshotAlt:
				"Kunbord board with four columns of cards showing priorities and categories, including a shared workspace.",
		},
		collab: {
			eyebrow: "Built for collaboration",
			heading: "Work together. Stay organised.",
			subtitle:
				"Create a shared workspace and invite a friend to start collaborating on a board.",
			shared: {
				title: "Shared workspaces",
				description: "Work on the same boards with your team.",
			},
			invite: {
				title: "Invite and manage users",
				description:
					"Bring teammates into a workspace and stay in control of who has access.",
			},
			archive: {
				title: "Archive mode",
				description:
					"Archive finished items to keep boards clean, and bring them back whenever you need them.",
			},
			ux: {
				title: "Improved experience",
				description:
					"A cleaner, faster interface that stays out of your way, on any screen.",
			},
		},
		ai: {
			eyebrow: "AI, when you want it",
			headingBefore: "Kunbord is drizzled with ",
			headingHighlight: "AI",
			subtitle:
				"Optional AI suggestions and item drafts for your kanban boards. AI is off by default: the owner of each workspace turns it on under AI usage in Settings, and nothing lands on your board until you accept it.",
			suggestions: {
				title: "Suggested names, descriptions and categories",
				description:
					"Ask for a suggestion for an item's name, description or category, then keep it, edit it or ignore it.",
			},
			drafts: {
				title: "Draft several items at once",
				description:
					"Describe what you need in a few words and AI drafts the items for your board. Accept the ones you want, one at a time or all at once.",
			},
			context: {
				title: "You decide what it sees",
				description:
					"Workspace owners choose whether drafts can see other board names, category names and the newest item names on the board.",
			},
			model: {
				label: "The model",
				body: "Kunbord's AI runs on Qwen3.5 122B A10B, an open-weights model from Alibaba hosted by Databricks. Kunbord reaches it through Neon AI Gateway in Frankfurt, not through Alibaba's own service.",
				modelLink: "Model details on Neon",
				weightsLink: "Open weights on Hugging Face",
			},
			caveat:
				"AI can be wrong. Suggestions and drafts come from a language model and can be inaccurate, incomplete or irrelevant, so check them before you accept them. When you use AI, your prompt and its context are sent to the AI provider in clear text.",
		},
		creator: {
			eyebrow: "Who's behind Kunbord",
			heading: "Created by Haglund Software",
			companyNote: "A sole proprietorship (enkeltpersonforetak) in Norway.",
			about:
				"Haglund Software is run by Vegard Haglund, a backend developer with a passion for building privacy-friendly and user-friendly software.",
			commitment:
				"Haglund Software goes to great lengths to keep Kunbord maintained and up to date, and to support every user and customer of kunbord.com.",
			websiteLink: "haglundsoftware.no",
			portraitAlt: "Portrait of Vegard Haglund",
		},
		showcase: {
			eyebrow: "See it in action",
			heading: "A closer look",
			subtitle: "Pick a feature to see it in the app.",
			placeholder: "Screenshot coming soon",
			tabs: {
				roles: {
					tab: "Roles",
					title: "Control who can do what",
					description:
						"Give each collaborator read, edit, archive or admin access, and change it any time.",
					alt: "Kunbord collaborator list with a permission picker for each member.",
				},
				invites: {
					tab: "Invite links",
					title: "Bring your team in with a link",
					description:
						"Create a single-use invite link and send it to a teammate. Links expire after a set time, and you can revoke them whenever you want.",
					alt: "Kunbord workspace settings showing a newly created invite link ready to copy.",
				},
				assign: {
					tab: "Assign items",
					title: "Make it clear who's on it",
					description:
						"Assign an item to anyone in the workspace, so everyone knows who is working on it.",
					alt: "Kunbord item editor with an assignee picker.",
				},
				notifications: {
					tab: "Notifications",
					title: "Know when it's your turn",
					description:
						"Get notified when you are assigned an item, or when the activity log settings change.",
					alt: "Kunbord notification menu with unread notifications.",
				},
				activityLog: {
					tab: "Activity log",
					title: "See what changed, and who changed it",
					description:
						"Turn on the activity log to keep a record of changes for 3 to 30 days. Everyone in the workspace is told when it is turned on.",
					alt: "Kunbord activity log listing recent changes with time, person and details.",
				},
			},
		},
	},
};
