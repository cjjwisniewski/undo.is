import resumeDataRaw from '../../lib/resumeData.json';

export const prerender = true;
export const trailingSlash = 'never';

interface ResumeBullet {
	bullet: string;
}

interface ResumeEntry {
	company?: string;
	location?: string;
	title: string;
	dates: string;
	'description-bullets'?: ResumeBullet[];
}

interface ResumeSkillGroup {
	category: string;
	skills?: { item: string }[];
}

interface ResumeCertification {
	certification: string;
	'date-obtained': string;
}

interface ResumeEducation {
	school: string;
	location: string;
	'degree-type': string;
	major: string;
	minor?: string;
	dates: string;
}

interface ResumeData {
	objective?: { content?: string };
	experience?: { content?: ResumeEntry[] };
	certifications?: { content?: ResumeCertification[] };
	skills?: { content?: ResumeSkillGroup[] };
	education?: { content?: ResumeEducation[] };
	volunteering?: { content?: ResumeEntry[] };
}

const resumeData = resumeDataRaw as ResumeData;

function stripHtml(value: string): string {
	return value
		.replace(/<br\s*\/?>/gi, ' / ')
		.replace(/<[^>]+>/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

function formatExperience(entries: ResumeEntry[]): string {
	let currentCompany = '';
	let currentLocation = '';

	return entries
		.map((entry) => {
			if (entry.company) {
				currentCompany = stripHtml(entry.company);
				currentLocation = entry.location ? stripHtml(entry.location) : '';
			}
			const title = stripHtml(entry.title);
			const dates = stripHtml(entry.dates);
			const org = currentLocation ? `${currentCompany} (${currentLocation})` : currentCompany;
			const header = org ? `### ${title} — ${org} (${dates})` : `### ${title} (${dates})`;
			const bullets = (entry['description-bullets'] ?? [])
				.map((b) => `- ${stripHtml(b.bullet)}`)
				.join('\n');
			return bullets ? `${header}\n${bullets}` : header;
		})
		.join('\n\n');
}

function buildLlmsTxt(): string {
	const summary =
		resumeData.objective?.content ??
		'Cloud Platform Architect based in Pittsburgh, PA specializing in multi-account AWS and Azure platforms, Zero Trust access, Terraform automation, and regulated enterprise tooling.';

	const experienceSection = formatExperience(resumeData.experience?.content ?? []);

	const skillsSection = (resumeData.skills?.content ?? [])
		.map((group) => {
			const items = (group.skills ?? []).map((s) => stripHtml(s.item)).join(', ');
			return `- **${stripHtml(group.category)}**: ${items}`;
		})
		.join('\n');

	const certificationsSection = (resumeData.certifications?.content ?? [])
		.map((cert) => `- ${stripHtml(cert.certification)} (${stripHtml(cert['date-obtained'])})`)
		.join('\n');

	const educationSection = (resumeData.education?.content ?? [])
		.map((edu) => {
			const minor = edu.minor ? `, Minor in ${stripHtml(edu.minor)}` : '';
			return `- ${stripHtml(edu['degree-type'])} in ${stripHtml(edu.major)}${minor} — ${stripHtml(edu.school)}, ${stripHtml(edu.location)} (${stripHtml(edu.dates)})`;
		})
		.join('\n');

	const volunteeringSection = formatExperience(resumeData.volunteering?.content ?? []);

	return `# Cameron Wisniewski (undo.is)

> ${stripHtml(summary)}

- **Role**: VP, Cloud Platform Architect at First National Bank
- **Location**: Pittsburgh, PA
- **Website**: https://www.undo.is/
- **Email**: cameron@undo.is
- **GitHub**: https://github.com/cjjwisniewski
- **LinkedIn**: https://linkedin.com/in/CameronWisniewski

## Pages

- [Home](https://www.undo.is/): Bio, focus areas, and selected work index.
- [Projects](https://www.undo.is/projects/): Architecture-focused writeups of enterprise cloud initiatives and personal/community systems.
- [Resume](https://www.undo.is/resume/): Full professional experience, active certifications, skills, education, and volunteering ([PDF](https://www.undo.is/resume.pdf)).
- [Status](https://www.undo.is/status/): Live outage-proof homelab host telemetry powered by Cloudflare Workers and KV (API: https://status.undo.is/api/status).

## Enterprise Cloud Highlights

- **Divestment Cloud Separation** (Crown Castle, 2024–2026): Zero-downtime separation of a shared enterprise cloud platform into three independently governed AWS environments with IAM boundaries, network isolation, and cutover sequencing.
- **Zero Trust IAM Elimination** (Crown Castle, 2022–2024): Replaced standing IAM credentials across 50+ AWS accounts with short-lived Teleport certificates, cutting lateral movement window to 4 hours and enforcing Terraform + Checkov policy-as-code gates.
- **Enterprise AI Guardrails** (Crown Castle, 2024–2026): Production agentic AI framework on AWS Bedrock and Lyzr with enterprise LLM guardrails, identity-scoped agent access, and the organization's first external-facing Amazon API Gateway platform.

## Projects

- [Seeker](https://seeker.cityoftraitors.com): Collectible card stock and historical pricing engine monitoring 9 international marketplaces on Azure Functions (Python), Storage Queues, Azure APIM, WireGuard EU VPN sidecar, Terraform, and SvelteKit. Includes a zero-auth [interactive demo](https://seeker.cityoftraitors.com/demo). ([GitHub](https://github.com/cjjwisniewski/seeker.cityoftraitors.com))
- [Lattice](https://lattice.cityoftraitors.com): Field-weighted Premodern and Legacy Magic: the Gathering matchup matrix, versioned 75-card decklist tracker, offline-capable SvelteKit PWA, and identity-isolated Streamable HTTP MCP server (\`/mcp\`) on Azure Functions, APIM, and Table Storage. Includes a [demo sandbox](https://lattice.cityoftraitors.com/demo) and [metagame snapshot](https://lattice.cityoftraitors.com/meta). ([GitHub](https://github.com/cjjwisniewski/lattice.cityoftraitors.com))
- [undo.is Status](https://www.undo.is/status/): Outage-proof edge status API and homelab UPS/host telemetry pipeline using signed heartbeats, Cloudflare Workers, Workers KV, Telegraf, InfluxDB 2.7, and Grafana. ([Infra repo](https://github.com/cjjwisniewski/undo.is_infra))
- [City of Traitors](https://cityoftraitors.com): Long-form Premodern Magic: the Gathering chronicles and tournament reports built with SvelteKit and Azure Storage.
- [Pitt Imps](https://pittimps.com): Pittsburgh Premodern MTG community site with a Markdown-driven event schedule and Discord coordination. ([GitHub](https://github.com/cjjwisniewski/pittimps.com))

## Experience

${experienceSection}

## Active Certifications

${certificationsSection}

## Skills

${skillsSection}

## Education

${educationSection}

## Volunteering

${volunteeringSection}
`;
}

export async function GET() {
	return new Response(buildLlmsTxt(), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8'
		}
	});
}
