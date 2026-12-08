<script lang="ts">
  import { onMount } from "svelte";
  import seekerPreviewWebp from "$lib/screenshots/seeker-watchlist.png?w=1280&format=webp";
  import seekerPreviewPng from "$lib/screenshots/seeker-watchlist.png?w=1280&format=png";
  import seekerDarkWebp from "$lib/screenshots/seeker-watchlist-dark.png?w=1280&format=webp";
  import seekerDarkPng from "$lib/screenshots/seeker-watchlist-dark.png?w=1280&format=png";
  import upsPreviewWebp from "$lib/screenshots/homelab-ups.png?w=1200&format=webp";
  import upsPreviewPng from "$lib/screenshots/homelab-ups.png?w=1200&format=png";
  import upsDarkWebp from "$lib/screenshots/homelab-ups-dark.png?w=1200&format=webp";
  import upsDarkPng from "$lib/screenshots/homelab-ups-dark.png?w=1200&format=png";
  import latticePreviewWebp from "$lib/screenshots/lattice-demo.png?w=1280&format=webp";
  import latticePreviewPng from "$lib/screenshots/lattice-demo.png?w=1280&format=png";
  import latticeDarkWebp from "$lib/screenshots/lattice-demo-dark.png?w=1280&format=webp";
  import latticeDarkPng from "$lib/screenshots/lattice-demo-dark.png?w=1280&format=png";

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
        "Led the technical separation of a shared enterprise cloud platform into three independently governed environments during a corporate divestment, defining IAM boundaries, network isolation, data ownership, and cutover sequencing without downtime.",
      stack: ["AWS", "Multi-Account IAM", "Network Isolation", "Terraform"]
    },
    {
      id: "zero-trust-iam",
      name: "Zero Trust IAM Elimination",
      context: "Crown Castle · 2022–2024",
      tagline: "Short-lived certificate access & policy-as-code across 50+ AWS accounts",
      summary:
        "Replaced standing IAM credentials across 50+ AWS accounts with short-lived certificates via Teleport Zero Trust access, cutting the lateral movement window to 4 hours and automating SOC2 session auditing. Paired with Terraform and Checkov pipelines that blocked non-conformant deployments before merge.",
      stack: ["AWS", "Teleport", "Zero Trust", "Terraform", "Checkov", "SOC2"]
    },
    {
      id: "agentic-ai-guardrails",
      name: "Enterprise AI Guardrails",
      context: "Crown Castle · 2024–2026",
      tagline: "Production agentic AI governance & external API platform",
      summary:
        "Built a production agentic AI framework on AWS Bedrock and Lyzr with enterprise LLM guardrails and identity-scoped agent access, alongside the organization's first external-facing Amazon API Gateway platform.",
      stack: ["AWS Bedrock", "Lyzr", "Amazon API Gateway", "LLM Guardrails", "IAM"]
    }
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
        "An availability tracker and historical pricing engine monitoring 9 international marketplaces on Azure serverless primitives and Terraform. Live accounts are invite-only, with an isolated client-side /demo sandbox to explore the watchlist and Discord alert previews without signing in.",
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
          text: "Defense-in-depth boundary via Azure APIM, Cloudflare edge CSP/HSTS transform rules, Discord OAuth2 with custom HS256 JWT validation, and IP-restricted compute provisioned in Terraform, paired with a localStorage-backed /demo mode."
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
      id: "lattice",
      name: "Lattice",
      tagline: "Field-weighted MTG matchup matrix, decklist tracker & MCP server",
      summary:
        "A Premodern and Legacy Magic: the Gathering matchup matrix, field-weighted win-rate engine, and versioned 75-card decklist tracker. Built as an offline-capable PWA with a public /meta snapshot, a seeded /demo sandbox, and an authenticated MCP server for AI clients.",
      details: [
        {
          label: "Field-weighted analytics",
          text: "Computes win rates weighted against MTGTop8 metagame shares, normalizes archetypes and Scryfall card names, and groups co-occurring decklist edits together to avoid confounding-variable attribution."
        },
        {
          label: "MCP server & identity isolation",
          text: "Exposes a Streamable HTTP JSON-RPC 2.0 MCP endpoint (/mcp) behind Azure APIM with SHA-256-hashed personal Bearer tokens, resolving user_id strictly from the validated token or APIM header rather than LLM tool arguments."
        },
        {
          label: "Offline PWA & demo sandbox",
          text: "SvelteKit PWA queues match results offline with client_id idempotency so retries never create duplicate records, alongside a zero-auth /demo matrix with local round logging."
        }
      ],
      stack: [
        "Azure Functions",
        "Azure APIM",
        "Table Storage",
        "MCP",
        "Terraform",
        "SvelteKit",
        "Python"
      ],
      links: [
        { label: "Interactive Demo", href: "https://lattice.cityoftraitors.com/demo", external: true },
        { label: "Metagame Snapshot", href: "https://lattice.cityoftraitors.com/meta", external: true },
        { label: "lattice.cityoftraitors.com", href: "https://lattice.cityoftraitors.com", external: true },
        { label: "GitHub", href: "https://github.com/cjjwisniewski/lattice.cityoftraitors.com", external: true }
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
        "A long-form tournament report and editorial site for Premodern Magic: the Gathering, pairing clean digital typography with 1998 Exodus visual motifs and home to Seeker and Lattice.",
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
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.undo.is/" },
          { "@type": "ListItem", position: 2, name: "Projects", item: "https://www.undo.is/projects/" }
        ]
      },
      {
        "@type": "ItemList",
        name: "Personal & Community Systems",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "SoftwareSourceCode",
              name: "Seeker",
              description: "Collectible card stock and historical pricing platform monitoring 9 international marketplaces on Azure Functions and Terraform.",
              url: "https://seeker.cityoftraitors.com",
              codeRepository: "https://github.com/cjjwisniewski/seeker.cityoftraitors.com",
              programmingLanguage: ["Python", "TypeScript"],
              author: { "@id": "https://www.undo.is/#person" }
            }
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "SoftwareSourceCode",
              name: "Lattice",
              description: "Field-weighted MTG matchup matrix, offline PWA, and identity-isolated MCP server on Azure Functions and Terraform.",
              url: "https://lattice.cityoftraitors.com",
              codeRepository: "https://github.com/cjjwisniewski/lattice.cityoftraitors.com",
              programmingLanguage: ["Python", "TypeScript"],
              author: { "@id": "https://www.undo.is/#person" }
            }
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "SoftwareSourceCode",
              name: "undo.is Status",
              description: "Outage-proof homelab telemetry and edge status API backed by Cloudflare Workers, Workers KV, Telegraf, InfluxDB 2.7, and Grafana.",
              url: "https://www.undo.is/status/",
              codeRepository: "https://github.com/cjjwisniewski/undo.is_infra",
              author: { "@id": "https://www.undo.is/#person" }
            }
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@type": "WebSite",
              name: "City of Traitors",
              description: "Premodern Magic: the Gathering tournament reports and editorial site.",
              url: "https://cityoftraitors.com",
              author: { "@id": "https://www.undo.is/#person" }
            }
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@type": "SoftwareSourceCode",
              name: "Pitt Imps",
              description: "Pittsburgh Premodern Magic: the Gathering community site.",
              url: "https://pittimps.com",
              codeRepository: "https://github.com/cjjwisniewski/pittimps.com",
              programmingLanguage: "TypeScript",
              author: { "@id": "https://www.undo.is/#person" }
            }
          }
        ]
      }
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
              <figure class="project-figure">
                <a
                  href="https://seeker.cityoftraitors.com/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="figure-link"
                  aria-label="Open interactive Seeker demo sandbox in a new tab"
                >
                  <picture class="shot-light">
                    <source srcset={seekerPreviewWebp} type="image/webp" />
                    <img
                      src={seekerPreviewPng}
                      alt="Seeker multi-marketplace watchlist showing card availability and pricing across international vendors"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <picture class="shot-dark">
                    <source srcset={seekerDarkWebp} type="image/webp" />
                    <img
                      src={seekerDarkPng}
                      alt="Seeker multi-marketplace watchlist in dark mode showing card availability and pricing across international vendors"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </a>
                <figcaption class="figure-caption">
                  <span>Seeker multi-marketplace watchlist ledger</span>
                  <a
                    href="https://seeker.cityoftraitors.com/demo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Launch /demo <span aria-hidden="true">↗</span>
                  </a>
                </figcaption>
              </figure>
            {:else if project.id === "lattice"}
              <figure class="project-figure">
                <a
                  href="https://lattice.cityoftraitors.com/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="figure-link"
                  aria-label="Open interactive Lattice demo sandbox in a new tab"
                >
                  <picture class="shot-light">
                    <source srcset={latticePreviewWebp} type="image/webp" />
                    <img
                      src={latticePreviewPng}
                      alt="Lattice Premodern matchup matrix showing field-weighted win rates, coverage, and opponent archetype splits"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <picture class="shot-dark">
                    <source srcset={latticeDarkWebp} type="image/webp" />
                    <img
                      src={latticeDarkPng}
                      alt="Lattice Premodern matchup matrix in dark mode showing field-weighted win rates, coverage, and opponent archetype splits"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </a>
                <figcaption class="figure-caption">
                  <span>Lattice Premodern matchup matrix (/demo)</span>
                  <a
                    href="https://lattice.cityoftraitors.com/demo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Launch /demo <span aria-hidden="true">↗</span>
                  </a>
                </figcaption>
              </figure>
            {:else if project.id === "status"}
              <figure class="project-figure">
                <a
                  href="/status/"
                  class="figure-link"
                  aria-label="Open live undo.is system status page"
                >
                  <picture class="shot-light">
                    <source srcset={upsPreviewWebp} type="image/webp" />
                    <img
                      src={upsPreviewPng}
                      alt="Grafana UPS and power monitoring dashboard showing online status, battery capacity, output load, and temperature history"
                      width="1200"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                  <picture class="shot-dark">
                    <source srcset={upsDarkWebp} type="image/webp" />
                    <img
                      src={upsDarkPng}
                      alt="Grafana UPS and power monitoring dashboard in dark mode showing online status, battery capacity, output load, and temperature history"
                      width="1200"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </a>
                <figcaption class="figure-caption">
                  <span>UPS &amp; power telemetry in Grafana (Telegraf → InfluxDB 2.7)</span>
                  <a href="/status/">
                    Live /status/ <span aria-hidden="true">→</span>
                  </a>
                </figcaption>
              </figure>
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

  .shot-dark {
    display: none;
  }

  :global([data-theme="dark"]) .shot-light {
    display: none;
  }

  :global([data-theme="dark"]) .shot-dark {
    display: block;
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
  }
</style>
