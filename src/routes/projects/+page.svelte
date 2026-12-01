<script lang="ts">
  import { onMount } from "svelte";
  import seekerPreviewWebp from "$lib/screenshots/seeker-watchlist.png?w=960&format=webp";
  import seekerPreviewPng from "$lib/screenshots/seeker-watchlist.png?w=960&format=png";

  interface ProjectLink {
    label: string;
    href: string;
    external?: boolean;
  }

  interface ProjectDetail {
    label: string;
    text: string;
  }

  interface EnterpriseWork {
    id: string;
    name: string;
    context: string;
    tagline: string;
    summary: string;
    stack: string[];
  }

  interface Project {
    id: string;
    name: string;
    tagline: string;
    summary: string;
    details?: ProjectDetail[];
    stack: string[];
    links: ProjectLink[];
  }

  const enterpriseWork: EnterpriseWork[] = [
    {
      id: "divestment-separation",
      name: "Divestment Cloud Separation",
      context: "Crown Castle · 2024–2026",
      tagline: "Zero-downtime separation of a shared enterprise cloud platform",
      summary:
        "Led the architectural separation of a shared enterprise cloud platform into three independently governed environments during a corporate divestment — defining IAM boundaries, network isolation, data ownership, and migration sequencing to eliminate cross-entity blast radius while maintaining 100% uptime.",
      stack: ["AWS", "Multi-Account IAM", "Network Isolation", "Terraform"]
    },
    {
      id: "zero-trust-iam",
      name: "Zero Trust IAM Elimination",
      context: "Crown Castle · 2022–2024",
      tagline: "Short-lived certificate access & policy-as-code across 50+ AWS accounts",
      summary:
        "Engineered a Teleport Zero Trust access architecture eliminating 100% of standing IAM credentials across 50+ AWS accounts, reducing the lateral movement window to 4 hours and automating SOC2 session auditing. Paired with Terraform and Checkov policy-as-code pipelines preventing non-conformant infrastructure deployments by default.",
      stack: ["AWS", "Teleport", "Zero Trust", "Terraform", "Checkov", "SOC2"]
    },
    {
      id: "agentic-ai-guardrails",
      name: "Enterprise AI Guardrails",
      context: "Crown Castle · 2024–2026",
      tagline: "Production agentic AI governance & external API platform",
      summary:
        "Directed implementation of a production agentic AI framework on AWS Bedrock and Lyzr, establishing enterprise-wide LLM guardrails and identity-scoped access for agents alongside the organization's first external-facing Amazon API Gateway platform.",
      stack: ["AWS Bedrock", "Lyzr", "Amazon API Gateway", "LLM Guardrails", "IAM"]
    }
  ];

  const seekerFlow = [
    { eyebrow: "EDGE & AUTH", title: "Azure APIM", subtitle: "Discord OAuth + JWT" },
    { eyebrow: "COMPUTE", title: "Azure Functions", subtitle: "Python + WireGuard EU" },
    { eyebrow: "STATE & QUEUES", title: "Table & Queue", subtitle: "ETag Price History" },
    { eyebrow: "DELIVERY", title: "Discord Alerts", subtitle: "Restocks & Drops", accent: true }
  ];

  const statusBranches = [
    [
      { title: "Cloudflare Worker + KV", subtitle: "Outage-Proof Edge Status API", accent: true },
      { title: "undo.is/status", subtitle: "Public Live Telemetry View" }
    ],
    [
      { title: "Telegraf → InfluxDB 2.7", subtitle: "Time-Series Host & UPS Metrics" },
      { title: "Grafana + Discord", subtitle: "Dashboards & Incident Alerts" }
    ]
  ];

  interface StatusSummary {
    overall: "operational" | "degraded" | "offline";
    onlineCount: number;
    totalCount: number;
  }

  let liveStatus = $state<StatusSummary | null>(null);

  onMount(() => {
    const controller = new AbortController();
    fetch("https://status.undo.is/api/status", {
      cache: "no-store",
      signal: controller.signal
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: { overall?: string; hosts?: { status?: string }[] } | null) => {
        if (!payload || !Array.isArray(payload.hosts)) return;
        const totalCount = payload.hosts.length;
        const onlineCount = payload.hosts.filter((h) => h.status === "online").length;
        const overall =
          payload.overall === "operational" ||
          payload.overall === "degraded" ||
          payload.overall === "offline"
            ? payload.overall
            : "offline";
        liveStatus = { overall, onlineCount, totalCount };
      })
      .catch(() => {
        // Silently omit live readout if telemetry endpoint is unreachable
      });

    return () => controller.abort();
  });

  const projects: Project[] = [
    {
      id: "seeker",
      name: "Seeker",
      tagline: "Collectible card stock & historical pricing platform",
      summary:
        "A full-stack availability tracker and historical pricing engine monitoring 9 international marketplaces on Azure serverless primitives, defense-in-depth API security, and Terraform. Live accounts are invite-only, but an isolated client-side /demo sandbox lets anyone explore the watchlist, Scryfall pricing baseline, and Discord alert previews without signing in.",
      details: [
        {
          label: "Distributed pipeline",
          text: "Event-driven Azure Functions (Python 3.11) with Storage Queues and ETag optimistic concurrency orchestrate polling across 9 international marketplaces, including a containerized European scraper routed through a dedicated WireGuard EU VPN sidecar."
        },
        {
          label: "Data integrity",
          text: "Attribute verification checks language, finish, set, and collector number so noisy upstream API responses cannot pollute price history or trigger false alerts."
        },
        {
          label: "Security & demo sandbox",
          text: "Defense-in-depth boundary via Azure APIM, Cloudflare edge CSP/HSTS transform rules, Discord OAuth2 with custom HS256 JWT validation, and IP-restricted compute provisioned in Terraform — paired with a localStorage-backed /demo mode."
        }
      ],
      stack: [
        "Azure Functions",
        "Table & Queue Storage",
        "Azure APIM",
        "WireGuard",
        "Terraform",
        "SvelteKit",
        "Python"
      ],
      links: [
        { label: "Interactive Demo", href: "https://seeker.cityoftraitors.com/demo", external: true },
        { label: "seeker.cityoftraitors.com", href: "https://seeker.cityoftraitors.com", external: true },
        { label: "GitHub", href: "https://github.com/cjjwisniewski/seeker.cityoftraitors.com", external: true }
      ]
    },
    {
      id: "status",
      name: "undo.is Status",
      tagline: "Outage-proof homelab telemetry & edge status API",
      summary:
        "An edge-hosted status API and observability stack designed to keep reporting accurate health even during a full home-network or power outage. A local container pushes signed heartbeats to a Cloudflare Worker backed by Workers KV, while Telegraf, InfluxDB 2.7, and Grafana handle host and UPS metrics plus Discord alerts.",
      stack: [
        "Cloudflare Workers",
        "Workers KV",
        "InfluxDB 2.7",
        "Grafana",
        "Telegraf",
        "SvelteKit"
      ],
      links: [
        { label: "/status/", href: "/status/", external: false },
        { label: "undo.is_infra", href: "https://github.com/cjjwisniewski/undo.is_infra", external: true }
      ]
    },
    {
      id: "city-of-traitors",
      name: "City of Traitors",
      tagline: "Premodern Magic: the Gathering chronicles",
      summary:
        "A long-form tournament report and editorial site for Premodern Magic: the Gathering, pairing clean digital typography with 1998 Exodus visual motifs and hosting the Seeker platform.",
      stack: ["SvelteKit", "Static Site", "Markdown", "Azure Storage"],
      links: [
        { label: "cityoftraitors.com", href: "https://cityoftraitors.com", external: true }
      ]
    },
    {
      id: "pitt-imps",
      name: "Pitt Imps",
      tagline: "Pittsburgh Premodern MTG community",
      summary:
        "Home for Pittsburgh's Premodern Magic: the Gathering community, featuring a lightweight Markdown-driven event schedule, custom Pit Imp branding, and Discord coordination.",
      stack: ["Vite", "TypeScript", "Vanilla CSS", "Azure Storage"],
      links: [
        { label: "pittimps.com", href: "https://pittimps.com", external: true },
        { label: "GitHub", href: "https://github.com/cjjwisniewski/pittimps.com", external: true }
      ]
    }
  ];

  const breadcrumbJsonLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.undo.is/" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://www.undo.is/projects/" }
    ]
  })}<\/script>`;
</script>

<svelte:head>
  <title>Projects | undo.is</title>
  <meta
    name="description"
    content="Enterprise cloud architecture initiatives, serverless platforms, and homelab observability projects by Cameron Wisniewski."
  />
  <link rel="canonical" href="https://www.undo.is/projects/" />
  <meta property="og:title" content="Projects | undo.is" />
  <meta
    property="og:description"
    content="Enterprise cloud architecture initiatives, serverless platforms, and homelab observability projects by Cameron Wisniewski."
  />
  <meta property="og:url" content="https://www.undo.is/projects/" />
  <meta name="twitter:title" content="Projects | undo.is" />
  <meta
    name="twitter:description"
    content="Enterprise cloud architecture initiatives, serverless platforms, and homelab observability projects by Cameron Wisniewski."
  />
  <meta name="twitter:url" content="https://www.undo.is/projects/" />
  {@html breadcrumbJsonLd}
</svelte:head>

<section class="container projects-page">
  <header class="page-header">
    <h1>Projects &amp; Architecture</h1>
    <p class="subtitle">
      Enterprise cloud architecture initiatives alongside personal serverless platforms, homelab telemetry, and community sites.
    </p>
  </header>

  <section class="work-group" id="enterprise" aria-labelledby="enterprise-heading">
    <div class="group-header">
      <h2 id="enterprise-heading" class="group-label">Enterprise Architecture</h2>
      <a href="/resume/" class="group-link">Full career history →</a>
    </div>

    <div class="projects-list">
      {#each enterpriseWork as work (work.id)}
        <article class="project-row" id={work.id}>
          <div class="project-rail">
            <h3>{work.name}</h3>
            <span class="rail-context">{work.context}</span>
          </div>

          <div class="project-body">
            <p class="project-tagline">{work.tagline}</p>
            <p class="project-summary">{work.summary}</p>
            <p class="stack-line" aria-label="Technology stack">
              {work.stack.join(" · ")}
            </p>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <section class="work-group" id="personal" aria-labelledby="personal-heading">
    <div class="group-header">
      <h2 id="personal-heading" class="group-label">Personal &amp; Community Systems</h2>
    </div>

    <div class="projects-list">
      {#each projects as project (project.id)}
        <article class="project-row" id={project.id}>
          <div class="project-rail">
            <h3>{project.name}</h3>

            <ul class="project-links">
              {#each project.links as link}
                <li>
                  {#if link.external}
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      <span>{link.label}</span>
                      <span class="arrow" aria-hidden="true">↗</span>
                    </a>
                  {:else}
                    <a href={link.href}>
                      <span>{link.label}</span>
                      <span class="arrow" aria-hidden="true">→</span>
                    </a>
                  {/if}
                </li>
              {/each}
            </ul>

            {#if project.id === "status" && liveStatus}
              <a href="/status/" class="live-telemetry {liveStatus.overall}">
                <span class="telemetry-dot" aria-hidden="true"></span>
                <span>{liveStatus.onlineCount}/{liveStatus.totalCount} hosts online</span>
              </a>
            {/if}
          </div>

          <div class="project-body">
            <p class="project-tagline">{project.tagline}</p>
            <p class="project-summary">{project.summary}</p>

            {#if project.id === "seeker"}
              <div class="arch-diagram" aria-label="Seeker architecture: Edge and Discord OAuth through Azure APIM to Azure Functions with WireGuard EU sidecar, Queue and Table Storage, and Discord alert delivery.">
                <div class="flow-linear">
                  {#each seekerFlow as node, i}
                    <div class="flow-node" class:accent={node.accent}>
                      <span class="node-eyebrow">{node.eyebrow}</span>
                      <span class="node-title">{node.title}</span>
                      <span class="node-subtitle">{node.subtitle}</span>
                    </div>
                    {#if i < seekerFlow.length - 1}
                      <div class="flow-arrow" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                          <path d="M3 9H14M14 9L9.5 4.5M14 9L9.5 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                      </div>
                    {/if}
                  {/each}
                </div>
              </div>

              <figure class="project-figure">
                <a
                  href="https://seeker.cityoftraitors.com/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="figure-link"
                  aria-label="Open interactive Seeker demo sandbox in a new tab"
                >
                  <picture>
                    <source srcset={seekerPreviewWebp} type="image/webp" />
                    <img
                      src={seekerPreviewPng}
                      alt="Seeker multi-marketplace watchlist showing card availability and pricing across international vendors"
                      width="960"
                      height="600"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </a>
                <figcaption class="figure-caption">
                  <span>Seeker watchlist ledger across 9 marketplaces</span>
                  <a
                    href="https://seeker.cityoftraitors.com/demo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Launch /demo <span aria-hidden="true">↗</span>
                  </a>
                </figcaption>
              </figure>
            {:else if project.id === "status"}
              <div class="arch-diagram" aria-label="undo.is status architecture: Local host sends signed heartbeats to Cloudflare Workers and KV for edge status, while Telegraf ships metrics to InfluxDB 2.7 and Grafana.">
                <div class="flow-branch">
                  <div class="flow-node flow-source">
                    <span class="node-eyebrow">HOMELAB HOST</span>
                    <span class="node-title">Docker + UPS</span>
                    <span class="node-subtitle">Signed Heartbeat</span>
                  </div>

                  <div class="flow-arrow flow-split-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                      <path d="M3 9H14M14 9L9.5 4.5M14 9L9.5 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>

                  <div class="flow-branches">
                    {#each statusBranches as branch}
                      <div class="flow-branch-row">
                        {#each branch as node, i}
                          <div class="flow-node compact" class:accent={node.accent}>
                            <span class="node-title">{node.title}</span>
                            <span class="node-subtitle">{node.subtitle}</span>
                          </div>
                          {#if i < branch.length - 1}
                            <div class="flow-arrow" aria-hidden="true">
                              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                                <path d="M3 9H14M14 9L9.5 4.5M14 9L9.5 13.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                              </svg>
                            </div>
                          {/if}
                        {/each}
                      </div>
                    {/each}
                  </div>
                </div>
              </div>
            {/if}

            {#if project.details}
              <dl class="project-details">
                {#each project.details as item}
                  <div class="detail-row">
                    <dt>{item.label}</dt>
                    <dd>{item.text}</dd>
                  </div>
                {/each}
              </dl>
            {/if}

            <p class="stack-line" aria-label="Technology stack">
              {project.stack.join(" · ")}
            </p>
          </div>
        </article>
      {/each}
    </div>
  </section>
</section>

<style>
  .projects-page {
    padding: 3rem 2rem 4rem;
    max-width: 960px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 3rem;
  }

  .page-header {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .page-header h1 {
    font-size: clamp(1.85rem, 4vw, 2.4rem);
    line-height: 1.15;
    color: var(--text-primary);
  }

  .subtitle {
    color: var(--text-secondary);
    max-width: 62ch;
    font-size: 0.98rem;
  }

  .work-group {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .group-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .group-label {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  .group-link {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--accent-color);
  }

  .group-link:hover {
    color: var(--accent-hover);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .projects-list {
    display: flex;
    flex-direction: column;
  }

  .project-row {
    display: grid;
    grid-template-columns: 230px minmax(0, 1fr);
    gap: 1.5rem 2.5rem;
    padding: 2rem 0;
    border-top: 1px solid var(--border-color);
  }

  .project-row:last-child {
    border-bottom: 1px solid var(--border-color);
  }

  .project-rail {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    align-items: flex-start;
  }

  .project-rail h3 {
    font-family: var(--font-serif);
    font-size: 1.22rem;
    font-weight: 600;
    line-height: 1.25;
    color: var(--text-primary);
  }

  .rail-context {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: var(--text-muted);
  }

  .project-links {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .project-links a {
    display: inline-flex;
    align-items: baseline;
    gap: 0.35rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--accent-color);
    word-break: break-word;
  }

  .project-links a:hover {
    color: var(--accent-hover);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .arrow {
    font-size: 0.78rem;
    opacity: 0.8;
    flex-shrink: 0;
  }

  .live-telemetry {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: 0.25rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
  }

  .live-telemetry:hover {
    color: var(--text-primary);
  }

  .telemetry-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .live-telemetry.operational .telemetry-dot {
    background: var(--status-ok);
  }

  .live-telemetry.degraded .telemetry-dot {
    background: var(--status-warn);
  }

  .live-telemetry.offline .telemetry-dot {
    background: var(--status-err);
  }

  .project-body {
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
    min-width: 0;
  }

  .project-tagline {
    font-size: 1rem;
    font-weight: 500;
    color: var(--text-primary);
    line-height: 1.4;
  }

  .project-summary {
    font-size: 0.94rem;
    line-height: 1.68;
    color: var(--text-secondary);
    max-width: 62ch;
  }

  .arch-diagram {
    background: var(--bg-inset);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 0.85rem;
  }

  .flow-linear,
  .flow-branch,
  .flow-branch-row {
    display: flex;
    align-items: stretch;
    gap: 0.4rem;
  }

  .flow-branches {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
    min-width: 0;
  }

  .flow-node {
    flex: 1;
    min-width: 0;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 0.65rem 0.55rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 0.2rem;
  }

  .flow-node.compact {
    padding: 0.5rem 0.6rem;
  }

  .flow-node.accent {
    border-color: rgba(3, 105, 161, 0.45);
  }

  .flow-source {
    flex: 0 0 148px;
  }

  .node-eyebrow {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    font-weight: 500;
    letter-spacing: 0.05em;
    color: var(--accent-color);
    text-transform: uppercase;
  }

  .node-title {
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .node-subtitle {
    font-size: 0.7rem;
    color: var(--text-muted);
    line-height: 1.25;
  }

  .flow-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent-color);
    flex-shrink: 0;
  }

  .project-figure {
    margin: 0;
    display: flex;
    flex-direction: column;
    background: var(--bg-surface);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius);
    overflow: hidden;
  }

  .figure-link {
    display: block;
    line-height: 0;
    border-bottom: 1px solid var(--border-color);
    overflow: hidden;
  }

  .figure-link picture {
    display: block;
  }

  .figure-link img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top center;
    transition: opacity 0.15s ease;
  }

  @media (hover: hover) {
    .figure-link:hover img {
      opacity: 0.94;
    }
  }

  .figure-caption {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.5rem 1rem;
    flex-wrap: wrap;
    padding: 0.55rem 0.85rem;
    background: var(--bg-inset);
    font-family: var(--font-mono);
    font-size: 0.74rem;
    line-height: 1.45;
    color: var(--text-muted);
  }

  .figure-caption a {
    color: var(--accent-color);
    white-space: nowrap;
  }

  .figure-caption a:hover {
    color: var(--accent-hover);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .project-details {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding-left: 0.9rem;
    border-left: 1px solid var(--border-color);
  }

  .detail-row {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  .detail-row dt {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    font-weight: 500;
    color: var(--text-primary);
  }

  .detail-row dd {
    font-size: 0.9rem;
    line-height: 1.6;
    color: var(--text-secondary);
    max-width: 60ch;
  }

  .stack-line {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    line-height: 1.6;
    color: var(--text-muted);
    padding-top: 0.15rem;
  }

  @media (max-width: 768px) {
    .project-row {
      grid-template-columns: 1fr;
      gap: 1.15rem;
      padding: 1.75rem 0;
    }

    .project-links {
      flex-direction: row;
      flex-wrap: wrap;
      gap: 0.5rem 1.25rem;
    }
  }

  @media (max-width: 640px) {
    .projects-page {
      padding: 1.75rem 1rem 3rem;
      gap: 2.25rem;
    }

    .flow-linear,
    .flow-branch,
    .flow-branch-row {
      flex-direction: column;
      gap: 0.35rem;
    }

    .flow-source {
      flex: 1 1 auto;
    }

    .flow-branches {
      gap: 0.75rem;
    }

    .flow-branch-row {
      border-left: 2px solid rgba(3, 105, 161, 0.32);
      padding-left: 0.65rem;
    }

    .flow-arrow svg {
      transform: rotate(90deg);
    }
  }
</style>
