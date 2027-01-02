import type { ITranslations } from "./ITranslations";

export const en: ITranslations = {
	home: {
		meta: {
			title: "Kunbord – Encrypted, self-hosted kanban boards",
			description:
				"Open-source kanban boards for you and your team, on your own server. Encrypted at rest, with shared workspaces, live updates and optional AI suggestions.",
		},
		hero: {
			heading: "Encrypted kanban for you and your team.",
			subtitle:
				"Open-source boards you host yourself. Share a workspace, assign work and stay in the loop.",
			getStarted: "Get started",
			codeLink: "View on GitHub",
			screenshotAlt:
				"Kunbord board with four columns of cards showing priorities and categories, including a shared workspace.",
		},
		openSource: {
			eyebrow: "Kunbord is open source",
			heading: "Host it yourself and stay in control of your data.",
			subtitle:
				"Run Kunbord on your own server, with your own database. The code is public under the AGPL-3.0 license.",
			quickStart: "Quick start",
			codeLink: "View the code on GitHub",
			bring: {
				title: "You bring",
				subtitle: "Set up once",
				items: [
					{
						title: "A server with Docker",
						description: "Any x64 (amd64) machine, at home or in the cloud.",
					},
					{
						title: "PostgreSQL 17 or newer",
						description: "Hosted, for example by Neon, or on your own server.",
					},
					{
						title: "Two encryption keys",
						description: "Made with one command. Keep them safe.",
					},
				],
			},
			starts: {
				title: "Docker Compose starts",
				subtitle: "Ready with one command",
				items: [
					{
						title: "Kunbord",
						description: "The web app and the API behind it.",
					},
					{
						title: "Caddy",
						description: "Serves it all on one address, with rate limits.",
					},
				],
			},
		},
		docs: {
			heading: "Get started with Kunbord",
			railwayLink: "One-click deploy on Railway",
		},
		collab: {
			eyebrow: "Built for collaboration",
			heading: "Work together. Stay organised.",
			subtitle:
				"Create a shared workspace, send your teammates an invite link, and plan the work together.",
			shared: {
				title: "Shared workspaces",
				description: "Work on the same boards with your team.",
			},
			invite: {
				title: "Invite and manage members",
				description:
					"Bring teammates into a workspace and stay in control of who has access.",
			},
			archive: {
				title: "Archive",
				description:
					"Archive finished items to keep boards clean, and bring them back whenever you need them.",
			},
			realtime: {
				title: "Real-time collaboration",
				description:
					"Changes show up for everyone on the board right away, and you're notified the moment an item is assigned to you.",
			},
		},
		security: {
			eyebrow: "Encrypted at rest",
			heading: "Encrypted before it reaches the database.",
			subtitle:
				"Kunbord uses envelope encryption. Every workspace and user has its own key, and those keys are locked with a master key that stays on the server. A database dump or backup can't be read on its own.",
			stepsLabel: "How envelope encryption works",
			steps: {
				masterKey: {
					title: "Master key",
					description:
						"Kept in the server's settings, never in the database.",
				},
				dataKeys: {
					title: "Data keys",
					description:
						"One for each workspace and user, locked with the master key before it is stored.",
				},
				content: {
					title: "Your content",
					description:
						"Encrypted with AES-256-GCM before it is saved.",
				},
			},
			encrypted: {
				title: "Encrypted",
				subtitle: "Unreadable in a database dump",
				items: [
					{
						title: "Workspace content",
						description:
							"Board, item and category names and descriptions.",
					},
					{
						title: "Activity log and notifications",
						description: "Every log entry and notification text.",
					},
					{
						title: "Usernames and email addresses",
						description: "Encrypted with each user's own key.",
					},
				],
			},
			notCovered: {
				title: "Not covered",
				subtitle: "Worth knowing",
				items: [
					{
						title: "Dates, roles and settings",
						description:
							"Stored unencrypted, along with IDs and priorities.",
					},
					{
						title: "Not end-to-end",
						description:
							"The server holds the master key, so whoever runs it can read your data.",
					},
					{
						title: "Emails",
						description:
							"Your mail provider can read them. Notification emails only contain workspace names and a count.",
					},
					{
						title: "AI requests",
						description:
							"If you turn AI on, prompts are sent to Neon and the model's provider, where Kunbord's encryption doesn't cover them.",
					},
				],
			},
			detailsLink: "What Kunbord protects, and what it doesn't",
		},
		retention: {
			eyebrow: "Privacy and GDPR",
			heading: "Old data deletes itself.",
			subtitle:
				"Once a day, Kunbord deletes old notifications, invite links, AI usage totals and activity log entries. You choose how long each of them is kept, which makes it easier to follow the GDPR's rule against storing personal data for longer than you need it.",
			detailsLink: "What is deleted, and how to change it",
		},
		ai: {
			eyebrow: "AI, when you want it",
			heading: "Bring your own AI.",
			subtitle:
				"Connect a model, and Kunbord can suggest names and draft items for your boards. AI is off until you set it up, and each workspace owner chooses whether to use it. Nothing lands on your board until you accept it.",
			suggestions: {
				title: "Suggested names, descriptions and categories",
				description:
					"Get a suggested name, description or category for an item, then keep it, edit it or ignore it.",
			},
			drafts: {
				title: "Draft several items at once",
				description:
					"Describe what you need in a few words, and AI drafts the items for your board. Accept the ones you want, one at a time or all at once.",
			},
			context: {
				title: "You decide what it sees",
				description:
					"Workspace owners choose whether drafts can see other board names, category names and the newest item names on the board.",
			},
			model: {
				label: "You provide the model",
				body: "Kunbord doesn't include a model, so you connect your own. For now, that only works through Neon AI Gateway. Create a Neon account, choose one of its chat models, and pay Neon for what you use.",
				connectLink: "How to connect a model",
				gatewayLink: "About Neon AI Gateway",
				modelsLink: "Available models",
			},
			caveat:
				"AI can be wrong. Suggestions and drafts come from a language model and can be inaccurate, incomplete or irrelevant, so check them before you accept them. When you use AI, your prompt and its context are sent to Neon and the model's provider, where Kunbord's encryption doesn't cover them.",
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
			tabs: {
				roles: {
					tab: "Roles",
					title: "Control who can do what",
					description:
						"Give each collaborator read, edit, archive or admin access, and change it at any time.",
					alt: "Kunbord workspace access settings, listing what each permission allows.",
				},
				invites: {
					tab: "Invite links",
					title: "Bring your team in with a link",
					description:
						"Create a single-use invite link and send it to a teammate. Links expire after a set time, and you can revoke them whenever you want.",
					alt: "Kunbord invite links, listed with their permission, expiry time and whether they have been used.",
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
						"Get notified when you're assigned an item or your permission changes. If email is set up, you can also get an email about what you haven't read.",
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
