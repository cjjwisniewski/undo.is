export interface SiteProfile {
	name: string;
	title: string;
	domainFocus: string;
	email: string;
	github: string;
	linkedin: string;
	location: string;
	employer: string;
	alumniOf: string;
	description: string;
	metaDescription: string;
	knowsAbout: string[];
}

export interface SelectedWorkItem {
	name: string;
	meta: string;
	summary: string;
	href: string;
	external: boolean;
}

export interface EnterpriseWork {
	id: string;
	name: string;
	context: string;
	tagline: string;
	summary: string;
	stack: string[];
}

export interface ProjectLink {
	label: string;
	href: string;
	external?: boolean;
}

export interface ProjectDetail {
	label: string;
	text: string;
}

export interface Project {
	id: string;
	name: string;
	tagline: string;
	summary: string;
	details?: ProjectDetail[];
	stack: string[];
	links: ProjectLink[];
}

export const siteProfile: SiteProfile = {
	name: 'Cameron Wisniewski',
	title: 'VP, Cloud Platform Architect',
	domainFocus: 'AWS & Azure · Zero Trust · Terraform IaC · Platform Engineering',
	email: 'cameron@undo.is',
	github: 'https://github.com/cjjwisniewski',
	linkedin: 'https://linkedin.com/in/CameronWisniewski',
	location: 'Pittsburgh, PA',
	employer: 'First National Bank',
	alumniOf: 'Saint Vincent College',
	description:
		'Cloud Platform Architect based in Pittsburgh, working across AWS and Azure on multi-account Terraform platforms, Zero Trust access, and regulated enterprise tooling. Outside of work I run a homelab and build small serverless tools for niche hobbies.',
	metaDescription:
		'Cameron Wisniewski, VP and Cloud Platform Architect specializing in multi-account AWS and Azure platforms, Zero Trust security, Terraform IaC, and regulated enterprise enablement.',
	knowsAbout: [
		'Cloud Platform Architecture',
		'Amazon Web Services (AWS)',
		'Microsoft Azure',
		'Zero Trust Security',
		'Terraform Infrastructure as Code',
		'Platform Engineering',
		'Enterprise AI Guardrails'
	]
};

export const selectedWork: SelectedWorkItem[] = [
	{
		name: 'Enterprise Cloud',
		meta: 'AWS · Teleport · Bedrock',
		summary:
			'Three-way divestment cloud separation, Teleport Zero Trust across 50+ AWS accounts, and Bedrock AI guardrails.',
		href: '/projects/#enterprise',
		external: false
	},
	{
		name: 'Seeker',
		meta: 'Azure · Python · Terraform',
		summary: '9-marketplace stock & pricing engine with an interactive zero-auth demo mode.',
		href: '/projects/#seeker',
		external: false
	},
	{
		name: 'Lattice',
		meta: 'Azure · MCP · SvelteKit',
		summary: 'Field-weighted MTG matchup matrix, offline PWA, and identity-isolated MCP server.',
		href: '/projects/#lattice',
		external: false
	},
	{
		name: 'undo.is Status',
		meta: 'Cloudflare Workers · KV · Grafana',
		summary: 'Outage-proof edge status API and homelab UPS/host telemetry pipeline.',
		href: '/status/',
		external: false
	},
	{
		name: 'City of Traitors',
		meta: 'SvelteKit · Static · Azure',
		summary: 'Long-form Premodern Magic: the Gathering chronicles and tournament reports.',
		href: 'https://cityoftraitors.com',
		external: true
	}
];

export const enterpriseWork: EnterpriseWork[] = [
	{
		id: 'divestment-separation',
		name: 'Divestment Cloud Separation',
		context: 'Crown Castle · 2024–2026',
		tagline: 'Zero-downtime separation of a shared enterprise cloud platform',
		summary:
			'Led the technical separation of a shared enterprise cloud platform into three independently governed environments during a corporate divestment, defining IAM boundaries, network isolation, data ownership, and cutover sequencing without downtime.',
		stack: ['AWS', 'Multi-Account IAM', 'Network Isolation', 'Terraform']
	},
	{
		id: 'zero-trust-iam',
		name: 'Zero Trust IAM Elimination',
		context: 'Crown Castle · 2022–2024',
		tagline: 'Short-lived certificate access & policy-as-code across 50+ AWS accounts',
		summary:
			'Replaced standing IAM credentials across 50+ AWS accounts with short-lived certificates via Teleport Zero Trust access, cutting the lateral movement window to 4 hours and automating SOC2 session auditing. Paired with Terraform and Checkov pipelines that blocked non-conformant deployments before merge.',
		stack: ['AWS', 'Teleport', 'Zero Trust', 'Terraform', 'Checkov', 'SOC2']
	},
	{
		id: 'agentic-ai-guardrails',
		name: 'Enterprise AI Guardrails',
		context: 'Crown Castle · 2024–2026',
		tagline: 'Production agentic AI governance & external API platform',
		summary:
			"Built a production agentic AI framework on AWS Bedrock and Lyzr with enterprise LLM guardrails and identity-scoped agent access, alongside the organization's first external-facing Amazon API Gateway platform.",
		stack: ['AWS Bedrock', 'Lyzr', 'Amazon API Gateway', 'LLM Guardrails', 'IAM']
	}
];

export const projects: Project[] = [
	{
		id: 'seeker',
		name: 'Seeker',
		tagline: 'Collectible card stock & historical pricing platform',
		summary:
			'An availability tracker and historical pricing engine monitoring 9 international marketplaces on Azure serverless primitives and Terraform. Live accounts are invite-only, with an isolated client-side /demo sandbox to explore the watchlist and Discord alert previews without signing in.',
		details: [
			{
				label: 'Distributed pipeline',
				text: 'Event-driven Azure Functions (Python 3.11) with Storage Queues and ETag optimistic concurrency orchestrate polling across 9 international marketplaces, including a containerized European scraper routed through a dedicated WireGuard EU VPN sidecar.'
			},
			{
				label: 'Data integrity',
				text: 'Attribute verification checks language, finish, set, and collector number so noisy upstream API responses cannot pollute price history or trigger false alerts.'
			},
			{
				label: 'Security & demo sandbox',
				text: 'Defense-in-depth boundary via Azure APIM, Cloudflare edge CSP/HSTS transform rules, Discord OAuth2 with custom HS256 JWT validation, and IP-restricted compute provisioned in Terraform, paired with a localStorage-backed /demo mode.'
			}
		],
		stack: [
			'Azure Functions',
			'Table & Queue Storage',
			'Azure APIM',
			'WireGuard',
			'Terraform',
			'SvelteKit',
			'Python'
		],
		links: [
			{
				label: 'Interactive Demo',
				href: 'https://seeker.cityoftraitors.com/demo',
				external: true
			},
			{
				label: 'seeker.cityoftraitors.com',
				href: 'https://seeker.cityoftraitors.com',
				external: true
			},
			{
				label: 'GitHub',
				href: 'https://github.com/cjjwisniewski/seeker.cityoftraitors.com',
				external: true
			}
		]
	},
	{
		id: 'lattice',
		name: 'Lattice',
		tagline: 'Field-weighted MTG matchup matrix, decklist tracker & MCP server',
		summary:
			'A Premodern and Legacy Magic: the Gathering matchup matrix, field-weighted win-rate engine, and versioned 75-card decklist tracker. Built as an offline-capable PWA with a public /meta snapshot, a seeded /demo sandbox, and an authenticated MCP server for AI clients.',
		details: [
			{
				label: 'Field-weighted analytics',
				text: 'Computes win rates weighted against MTGTop8 metagame shares, normalizes archetypes and Scryfall card names, and groups co-occurring decklist edits together to avoid confounding-variable attribution.'
			},
			{
				label: 'MCP server & identity isolation',
				text: 'Exposes a Streamable HTTP JSON-RPC 2.0 MCP endpoint (/mcp) behind Azure APIM with SHA-256-hashed personal Bearer tokens, resolving user_id strictly from the validated token or APIM header rather than LLM tool arguments.'
			},
			{
				label: 'Offline PWA & demo sandbox',
				text: 'SvelteKit PWA queues match results offline with client_id idempotency so retries never create duplicate records, alongside a zero-auth /demo matrix with local round logging.'
			}
		],
		stack: [
			'Azure Functions',
			'Azure APIM',
			'Table Storage',
			'MCP',
			'Terraform',
			'SvelteKit',
			'Python'
		],
		links: [
			{
				label: 'Interactive Demo',
				href: 'https://lattice.cityoftraitors.com/demo',
				external: true
			},
			{
				label: 'Metagame Snapshot',
				href: 'https://lattice.cityoftraitors.com/meta',
				external: true
			},
			{
				label: 'lattice.cityoftraitors.com',
				href: 'https://lattice.cityoftraitors.com',
				external: true
			},
			{
				label: 'GitHub',
				href: 'https://github.com/cjjwisniewski/lattice.cityoftraitors.com',
				external: true
			}
		]
	},
	{
		id: 'status',
		name: 'undo.is Status',
		tagline: 'Outage-proof homelab telemetry & edge status API',
		summary:
			'An edge-hosted status API and observability stack designed to keep reporting accurate health even during a full home-network or power outage. A local container pushes authenticated heartbeats to a Cloudflare Worker backed by Workers KV, while Telegraf, InfluxDB 2.7, and Grafana handle host and UPS metrics plus Discord alerts.',
		details: [
			{
				label: 'Outage-isolated edge API',
				text: 'A local container pushes Bearer-authenticated heartbeats to a Cloudflare Worker backed by Workers KV, so status reads stay available even during a full home-network or power outage.'
			},
			{
				label: 'Failover & caching',
				text: 'Constant-time token verification, strict host-ID allowlisting, and an 11-minute stale threshold automatically mark hosts offline if heartbeats stop. Edge caching uses 30s s-maxage with bypass on manual refresh.'
			},
			{
				label: 'Metrics & alerting',
				text: 'Telegraf collects host and UPS telemetry into InfluxDB 2.7 for Grafana dashboards, with Discord alerts covering outages and power events.'
			}
		],
		stack: [
			'Cloudflare Workers',
			'Workers KV',
			'InfluxDB 2.7',
			'Grafana',
			'Telegraf',
			'SvelteKit'
		],
		links: [
			{ label: '/status/', href: '/status/', external: false },
			{
				label: 'undo.is_infra',
				href: 'https://github.com/cjjwisniewski/undo.is_infra',
				external: true
			}
		]
	},
	{
		id: 'city-of-traitors',
		name: 'City of Traitors',
		tagline: 'Premodern Magic: the Gathering chronicles',
		summary:
			'A long-form tournament report and editorial site for Premodern Magic: the Gathering, pairing clean digital typography with 1998 Exodus visual motifs and home to Seeker and Lattice.',
		stack: ['SvelteKit', 'Static Site', 'Markdown', 'Azure Storage'],
		links: [{ label: 'cityoftraitors.com', href: 'https://cityoftraitors.com', external: true }]
	},
	{
		id: 'pitt-imps',
		name: 'Pitt Imps',
		tagline: 'Pittsburgh Premodern MTG community',
		summary:
			"Home for Pittsburgh's Premodern Magic: the Gathering community, featuring a lightweight Markdown-driven event schedule, custom Pit Imp branding, and Discord coordination.",
		stack: ['Vite', 'TypeScript', 'Vanilla CSS', 'Azure Storage'],
		links: [
			{ label: 'pittimps.com', href: 'https://pittimps.com', external: true },
			{
				label: 'GitHub',
				href: 'https://github.com/cjjwisniewski/pittimps.com',
				external: true
			}
		]
	}
];
