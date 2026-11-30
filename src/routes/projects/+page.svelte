<script lang="ts">
  import { onMount } from "svelte";

  interface ProjectLink {
    label: string;
    href: string;
    external?: boolean;
  }

  interface ProjectDetail {
    label: string;
    text: string;
  }

  interface Project {
    id: string;
    name: string;
    tagline: string;
    summary: string;
    topology?: string[];
    details?: ProjectDetail[];
    stack: string[];
    links: ProjectLink[];
  }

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
        "A multi-marketplace availability tracker and historical pricing engine built on Azure serverless primitives, strict data-integrity checks, and Terraform.",
      topology: [
        "Azure APIM (Discord OAuth) -> Azure Functions (Python) -> Table & Queue Storage -> Discord Alerts"
      ],
      details: [
        {
          label: "Pipeline",
          text: "Azure Functions with Queue Triggers and Table Storage coordinate distributed stock polling and price history ingestion across marketplaces."
        },
        {
          label: "Data integrity",
          text: "Attribute verification checks language, finish, set, and collector number so noisy upstream API responses cannot pollute price history or trigger false alerts."
        },
        {
          label: "Edge & IaC",
          text: "Fronted by Azure API Management with Discord OAuth, with all serverless and storage resources provisioned declaratively in Terraform."
        }
      ],
      stack: [
        "Azure Functions",
        "Table & Queue Storage",
        "Azure APIM",
        "Terraform",
        "SvelteKit",
        "Python",
        "Discord OAuth"
      ],
      links: [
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
      topology: [
        "Homelab (Docker + UPS) -> Cloudflare Worker + KV -> undo.is/status",
        "Homelab (Telegraf)     -> InfluxDB 2.7           -> Grafana + Discord"
      ],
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
    content="Selected cloud architecture, serverless platform, and homelab observability projects by Cameron Wisniewski."
  />
  <link rel="canonical" href="https://www.undo.is/projects/" />
  <meta property="og:title" content="Projects | undo.is" />
  <meta
    property="og:description"
    content="Selected cloud architecture, serverless platform, and homelab observability projects by Cameron Wisniewski."
  />
  <meta property="og:url" content="https://www.undo.is/projects/" />
  <meta name="twitter:title" content="Projects | undo.is" />
  <meta
    name="twitter:description"
    content="Selected cloud architecture, serverless platform, and homelab observability projects by Cameron Wisniewski."
  />
  <meta name="twitter:url" content="https://www.undo.is/projects/" />
  {@html breadcrumbJsonLd}
</svelte:head>

<section class="container projects-page">
  <header class="page-header">
    <h1>Projects</h1>
    <p class="subtitle">
      Cloud architecture, serverless platforms, homelab observability, and community sites I build and run.
    </p>
  </header>

  <div class="projects-list">
    {#each projects as project (project.id)}
      <article class="project-row" id={project.id}>
        <div class="project-rail">
          <h2>{project.name}</h2>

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

          {#if project.topology}
            <div class="topology-block" aria-label="{project.name} architecture flow">
              {#each project.topology as line}
                <code>{line}</code>
              {/each}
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

<style>
  .projects-page {
    padding: 3rem 2rem 4rem;
    max-width: 960px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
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
    max-width: 60ch;
    font-size: 0.98rem;
  }

  .projects-list {
    display: flex;
    flex-direction: column;
  }

  .project-row {
    display: grid;
    grid-template-columns: 230px minmax(0, 1fr);
    gap: 1.5rem 2.5rem;
    padding: 2.25rem 0;
    border-top: 1px solid var(--border-color);
  }

  .project-row:last-child {
    border-bottom: 1px solid var(--border-color);
  }

  .project-rail {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    align-items: flex-start;
  }

  .project-rail h2 {
    font-size: 1.2rem;
    line-height: 1.25;
    color: var(--text-primary);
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
    background: #4ade80;
  }

  .live-telemetry.degraded .telemetry-dot {
    background: #fbbf24;
  }

  .live-telemetry.offline .telemetry-dot {
    background: #f87171;
  }

  .project-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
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

  .topology-block {
    background: var(--bg-inset);
    border: 1px solid var(--border-color);
    border-left: 2px solid var(--border-strong);
    border-radius: var(--border-radius);
    padding: 0.85rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    overflow-x: auto;
  }

  .topology-block code {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    line-height: 1.55;
    color: var(--text-secondary);
    white-space: pre;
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
    padding-top: 0.2rem;
  }

  @media (max-width: 768px) {
    .project-row {
      grid-template-columns: 1fr;
      gap: 1.15rem;
      padding: 1.85rem 0;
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
      gap: 1.75rem;
    }
  }
</style>
