import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { prerender as layoutPrerender, trailingSlash } from '../src/routes/+layout.ts';
import { GET as getSitemap, prerender as sitemapPrerender } from '../src/routes/sitemap.xml/+server.ts';
import {
	GET as getLlmsTxt,
	prerender as llmsPrerender,
	trailingSlash as llmsTrailingSlash
} from '../src/routes/llms.txt/+server.ts';
import { enterpriseWork, projects, selectedWork, siteProfile } from '../src/lib/siteData.ts';
import { RESUME_FILES, sanitizeResumeHtml, syncResume } from '../scripts/sync-resume.js';

const repoRoot = process.cwd();

test('root layout enforces static prerender and trailing slashes for Azure $web', () => {
	assert.equal(layoutPrerender, true);
	assert.equal(trailingSlash, 'always');
});

test('sitemap.xml endpoint prerenders valid XML with expected routes', async () => {
	assert.equal(sitemapPrerender, true);
	const response = await getSitemap();
	assert.equal(response.status, 200);
	assert.equal(response.headers.get('Content-Type'), 'application/xml');

	const xml = await response.text();
	assert.match(xml, /<\?xml version="1\.0" encoding="UTF-8" \?>/);
	assert.match(xml, /<urlset[\s\S]*<\/urlset>/);

	for (const route of ['/', '/projects/', '/resume/', '/status/']) {
		assert.ok(
			xml.includes(`<loc>https://www.undo.is${route}</loc>`),
			`Expected sitemap to include ${route}`
		);
	}
});

test('llms.txt endpoint prerenders clean markdown summary from resumeData', async () => {
	assert.equal(llmsPrerender, true);
	assert.equal(llmsTrailingSlash, 'never');
	const response = await getLlmsTxt();
	assert.equal(response.status, 200);
	assert.equal(response.headers.get('Content-Type'), 'text/plain; charset=utf-8');

	const body = await response.text();
	for (const heading of [
		'# Cameron Wisniewski (undo.is)',
		'## Pages',
		'## Projects',
		'## Experience',
		'## Active Certifications',
		'## Skills',
		'## Education'
	]) {
		assert.ok(body.includes(heading), `Expected llms.txt to include ${heading}`);
	}
	assert.ok(body.includes('First National Bank'));
	assert.ok(body.includes('Seeker'));
	assert.ok(body.includes('Lattice'));
	assert.doesNotMatch(body, /<br\s*\/?>/i);
});

test('siteData exports consistent profile, enterprise, and project metadata', () => {
	assert.equal(siteProfile.email, 'cameron@undo.is');
	assert.ok(selectedWork.length > 0);
	assert.ok(enterpriseWork.length > 0);
	assert.ok(projects.length > 0);
	for (const project of projects) {
		assert.ok(project.id && project.name && project.summary);
		assert.ok(project.links.length > 0, `Expected at least one link for ${project.name}`);
	}
});

test('committed resumeData.json satisfies resume page schema contract', () => {
	const raw = fs.readFileSync(path.join(repoRoot, 'src/lib/resumeData.json'), 'utf8');
	const data = JSON.parse(raw);

	const expectedSections = RESUME_FILES.map((file) => file.replace('.yml', ''));
	for (const section of expectedSections) {
		assert.ok(section in data, `Missing resumeData section: ${section}`);
	}

	assert.ok(Array.isArray(data.experience.content) && data.experience.content.length > 0);
	assert.ok(Array.isArray(data.certifications.content) && data.certifications.content.length > 0);
	assert.ok(Array.isArray(data.education.content) && data.education.content.length > 0);
	assert.ok(typeof data.profile === 'object');
});

test('syncResume parses YAML sections into JSON and rejects missing dataDir', async () => {
	const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'undois-sync-'));
	try {
		const dataDir = path.join(tmpRoot, '_data');
		fs.mkdirSync(dataDir, { recursive: true });
		fs.writeFileSync(
			path.join(dataDir, 'profile.yml'),
			'name: Test User\ntitle: Cloud Architect\n',
			'utf8'
		);
		fs.writeFileSync(
			path.join(dataDir, 'skills.yml'),
			'section-title: Skills\ncontent:\n  - Terraform\n  - Azure\n',
			'utf8'
		);

		const outputFile = path.join(tmpRoot, 'out', 'resumeData.json');
		const parsed = await syncResume({ dataDir, outputFile });

		assert.equal(parsed.profile.name, 'Test User');
		assert.deepEqual(parsed.skills.content, ['Terraform', 'Azure']);
		assert.ok(fs.existsSync(outputFile));

		const diskJson = JSON.parse(fs.readFileSync(outputFile, 'utf8'));
		assert.equal(diskJson.profile.title, 'Cloud Architect');

		await assert.rejects(
			() => syncResume({ dataDir: path.join(tmpRoot, 'missing'), outputFile }),
			/does not exist/
		);
	} finally {
		fs.rmSync(tmpRoot, { recursive: true, force: true });
	}
});

test('sanitizeResumeHtml strips unsafe markup and preserves allowed formatting', () => {
	assert.equal(
		sanitizeResumeHtml('Active Certifications<br><div style="font-size:0.8em; font-weight:normal">(Date)</div>'),
		'Active Certifications<br><div style="font-size:0.8em; font-weight:normal">(Date)</div>'
	);
	assert.equal(
		sanitizeResumeHtml('Hello <script>alert(1)</script><img src=x onerror=alert(1)><b>World</b>'),
		'Hello <b>World</b>'
	);
	assert.equal(
		sanitizeResumeHtml('<a href="javascript:alert(1)">bad</a> <a href="https://www.undo.is/">ok</a>'),
		'<a>bad</a> <a href="https://www.undo.is/" target="_blank" rel="noopener noreferrer">ok</a>'
	);
	assert.equal(
		sanitizeResumeHtml('<<x>script>alert(1)<</x>/script>Safe'),
		'Safe'
	);
	assert.equal(
		sanitizeResumeHtml('Start <script>alert(1)'),
		'Start '
	);
});

test('svelte.config.js configures adapter-static dist output with 404.html fallback', () => {
	const configSource = fs.readFileSync(path.join(repoRoot, 'svelte.config.js'), 'utf8');
	assert.match(configSource, /adapter-static/);
	assert.match(configSource, /pages:\s*['"]dist['"]/);
	assert.match(configSource, /fallback:\s*['"]404\.html['"]/);
});
