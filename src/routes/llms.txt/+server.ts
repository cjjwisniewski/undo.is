import resumeDataRaw from '../../lib/resumeData.json';
import { enterpriseWork, projects, siteProfile } from '../../lib/siteData.ts';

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

	const enterpriseSection = enterpriseWork
		.map((item) => `- **${item.name}** (${item.context}): ${item.summary} (${item.stack.join(', ')})`)
		.join('\n');

	const projectsSection = projects
		.map((project) => {
			const primaryLink = project.links.find((l) => !l.external && l.href.startsWith('/status'))
				?? project.links.find((l) => l.external && !l.label.includes('Demo') && !l.label.includes('Snapshot') && l.label !== 'GitHub')
				?? project.links[0];
			const href = primaryLink
				? primaryLink.href.startsWith('http')
					? primaryLink.href
					: `https://www.undo.is${primaryLink.href}`
				: 'https://www.undo.is/projects/';
			const extras = project.links
				.filter((l) => l !== primaryLink)
				.map((l) => {
					const u = l.href.startsWith('http') ? l.href : `https://www.undo.is${l.href}`;
					return `[${l.label}](${u})`;
				})
				.join(', ');
			const extraSuffix = extras ? ` — ${extras}` : '';
			return `- [${project.name}](${href}): ${project.summary} (${project.stack.join(', ')})${extraSuffix}`;
		})
		.join('\n');

	const volunteeringSection = formatExperience(resumeData.volunteering?.content ?? []);

	return `# ${siteProfile.name} (undo.is)

> ${stripHtml(summary)}

- **Role**: ${siteProfile.title} at ${siteProfile.employer}
- **Location**: ${siteProfile.location}
- **Website**: https://www.undo.is/
- **Email**: ${siteProfile.email}
- **GitHub**: ${siteProfile.github}
- **LinkedIn**: ${siteProfile.linkedin}

## Pages

- [Home](https://www.undo.is/): Bio, focus areas, and selected work index.
- [Projects](https://www.undo.is/projects/): Architecture-focused writeups of enterprise cloud initiatives and personal/community systems.
- [Resume](https://www.undo.is/resume/): Full professional experience, active certifications, skills, education, and volunteering ([PDF](https://www.undo.is/resume.pdf)).
- [Status](https://www.undo.is/status/): Live outage-proof homelab host telemetry powered by Cloudflare Workers and KV (API: https://status.undo.is/api/status).

## Enterprise Cloud Highlights

${enterpriseSection}

## Projects

${projectsSection}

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
