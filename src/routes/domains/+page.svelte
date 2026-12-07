<script lang="ts">
  import { onMount } from "svelte";
  import { openContactModal } from "$lib/contactModal.svelte";

  interface DomainListing {
    name: string;
    category: string;
    summary: string;
    priceNote: string;
    status: "Available" | "Reserved";
  }

  const domains: DomainListing[] = [
    {
      name: "naiad.io",
      category: "5-letter .io",
      summary: "Short, brandable .io domain I own and am open to selling.",
      priceNote: "Open to reasonable offers",
      status: "Available"
    }
  ];

  let referredDomain = $state<string | null>(null);

  const matchedReferred = $derived(
    referredDomain
      ? domains.find((d) => d.name.toLowerCase() === referredDomain?.toLowerCase()) ?? null
      : null
  );

  function openDomainInquiry(domainName: string) {
    openContactModal({
      heading: `Inquire about ${domainName}`,
      subject: `Domain Inquiry: ${domainName}`,
      domain: domainName
    });
  }

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("from") || params.get("domain") || "").trim().toLowerCase();
    // Accept only syntactically valid domain strings
    if (raw && /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9-]{2,})+$/.test(raw)) {
      referredDomain = raw;
    }
  });

  const metaDescription =
    "Curated domain names owned by Cameron Wisniewski that are currently available for acquisition, including naiad.io.";

  const breadcrumbJsonLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.undo.is/" },
      { "@type": "ListItem", position: 2, name: "Domains", item: "https://www.undo.is/domains/" }
    ]
  })}<\/script>`;
</script>

<svelte:head>
  <title>Domains for Sale | undo.is</title>
  <meta name="robots" content="noindex, nofollow" />
  <meta name="description" content={metaDescription} />
  <link rel="canonical" href="https://www.undo.is/domains/" />
  <meta property="og:title" content="Domains for Sale | undo.is" />
  <meta property="og:description" content={metaDescription} />
  <meta property="og:url" content="https://www.undo.is/domains/" />
  <meta name="twitter:title" content="Domains for Sale | undo.is" />
  <meta name="twitter:description" content={metaDescription} />
  <meta name="twitter:url" content="https://www.undo.is/domains/" />
  {@html breadcrumbJsonLd}
</svelte:head>

<section class="container domains-page">
  <header class="page-header">
    <h1>Domains for Sale</h1>
    <p class="subtitle">
      Domains I own and am open to parting with.
    </p>
  </header>

  {#if referredDomain}
    <div class="panel redirect-banner" role="status" aria-live="polite">
      <div class="redirect-copy">
        <p>
          {#if matchedReferred}
            You arrived from <strong>{matchedReferred.name}</strong>. This domain is available for
            acquisition.
          {:else}
            You arrived from <strong>{referredDomain}</strong>. Reach out directly if you'd like to
            inquire about availability.
          {/if}
        </p>
      </div>
      <button
        type="button"
        class="action-link primary"
        onclick={() => openDomainInquiry(referredDomain!)}
      >
        Inquire about {referredDomain}
      </button>
    </div>
  {/if}

  <div class="domains-list">
    {#each domains as domain (domain.name)}
      <article
        class="domain-row"
        class:highlighted={referredDomain === domain.name.toLowerCase()}
      >
        <div class="domain-rail">
          <h2>{domain.name}</h2>
          <span class="eyebrow">{domain.category}</span>
        </div>

        <div class="domain-body">
          <p class="summary">{domain.summary}</p>
          <div class="row-footer">
            <span class="price-note">{domain.priceNote}</span>
            <button
              type="button"
              class="action-link primary"
              onclick={() => openDomainInquiry(domain.name)}
            >
              Make an Offer
            </button>
          </div>
        </div>
      </article>
    {/each}
  </div>

  <div class="info-section">
    <h2>Transfers</h2>
    <p>
      Transfers go through standard registrar push / EPP auth code or Escrow.com.
    </p>
  </div>
</section>

<style>
  .domains-page {
    padding: 3rem 2rem;
    max-width: 900px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .page-header {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .eyebrow {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 500;
    letter-spacing: 0.03em;
    color: var(--text-muted);
  }

  h1 {
    font-size: clamp(1.85rem, 4vw, 2.5rem);
    line-height: 1.15;
    color: var(--text-primary);
  }

  .subtitle {
    color: var(--text-secondary);
    max-width: 62ch;
    line-height: 1.65;
  }

  .redirect-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem;
    flex-wrap: wrap;
    border-color: rgba(3, 105, 161, 0.45);
  }

  .redirect-copy {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    max-width: 56ch;
  }

  .redirect-copy strong {
    color: var(--text-primary);
  }

  .domains-list {
    display: flex;
    flex-direction: column;
  }

  .domain-row {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 1rem 2.5rem;
    padding: 1.75rem 0;
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
  }

  .domain-row.highlighted {
    border-top: 2px solid var(--accent-color);
  }

  .domain-rail {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .domain-rail h2 {
    font-size: clamp(1.35rem, 2.5vw, 1.65rem);
    color: var(--text-primary);
  }

  .domain-body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;
  }

  .summary {
    color: var(--text-secondary);
    line-height: 1.65;
  }

  .row-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .price-note {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    color: var(--text-muted);
  }

  .action-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.55rem 1.15rem;
    border-radius: var(--border-radius);
    border: none;
    font: inherit;
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .action-link.primary {
    background: var(--btn-primary-bg);
    color: var(--btn-primary-text);
  }

  .action-link.primary:hover {
    background: var(--btn-primary-hover);
    color: var(--btn-primary-text);
    text-shadow: none;
  }

  .info-section {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding-top: 0.25rem;
  }

  .info-section h2 {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  .info-section p {
    font-size: 0.94rem;
    line-height: 1.65;
    max-width: 62ch;
  }

  @media (max-width: 768px) {
    .domain-row {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .domains-page {
      padding: 1.5rem 1rem;
    }

    .redirect-banner .action-link,
    .row-footer .action-link {
      width: 100%;
      min-height: 44px;
    }
  }
</style>
