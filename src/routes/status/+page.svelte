<script lang="ts">
  import { onMount } from "svelte";

  interface HostStatus {
    id: string;
    label: string;
    role: string;
    status: "online" | "offline";
    uptime: number | null;
  }

  interface StatusPayload {
    overall: "operational" | "degraded" | "offline";
    stale: boolean;
    updated_at: number | null;
    hosts: HostStatus[];
  }

  let data = $state<StatusPayload | null>(null);
  let loading = $state(true);
  let refreshing = $state(false);
  let error = $state<string | null>(null);
  let nowTick = $state(Date.now());

  const bannerText = $derived.by(() => {
    if (!data) return "Checking status...";
    if (data.overall === "operational") return "All Systems Operational";
    if (data.overall === "degraded") return "Partial System Outage";
    return "Homelab Offline";
  });

  function formatUptime(seconds: number | null): string {
    if (seconds === null || seconds < 0) return "—";
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (days > 0) return `${days}d ${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  }

  function formatUpdated(ts: number | null): string {
    if (!ts) return "Never";
    return new Date(ts).toLocaleString();
  }

  function formatRelative(ts: number | null, now: number): string {
    if (!ts) return "";
    const diffSec = Math.max(0, Math.floor((now - ts) / 1000));
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.floor(diffHr / 24)}d ago`;
  }

  async function fetchStatus(manual = false) {
    if (manual) refreshing = true;
    try {
      const res = await fetch("https://status.undo.is/api/status", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      data = (await res.json()) as StatusPayload;
      nowTick = Date.now();
      error = null;
    } catch (err) {
      error = err instanceof Error ? err.message : "Failed to load status";
    } finally {
      loading = false;
      refreshing = false;
    }
  }

  onMount(() => {
    fetchStatus();
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchStatus();
      }
    }, 30_000);
    const clockTimer = setInterval(() => {
      nowTick = Date.now();
    }, 15_000);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        nowTick = Date.now();
        fetchStatus();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      clearInterval(timer);
      clearInterval(clockTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  });
  const breadcrumbJsonLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.undo.is/" },
      { "@type": "ListItem", position: 2, name: "Status", item: "https://www.undo.is/status/" }
    ]
  })}<\/script>`;
</script>

<svelte:head>
  <title>Status | undo.is</title>
  <meta name="description" content="Live availability status for undo.is homelab servers." />
  <link rel="canonical" href="https://www.undo.is/status/" />
  <meta property="og:title" content="System Status | undo.is" />
  <meta property="og:description" content="Live availability status for undo.is homelab servers." />
  <meta property="og:url" content="https://www.undo.is/status/" />
  <meta name="twitter:title" content="System Status | undo.is" />
  <meta name="twitter:description" content="Live availability status for undo.is homelab servers." />
  <meta name="twitter:url" content="https://www.undo.is/status/" />
  {@html breadcrumbJsonLd}
</svelte:head>

<section class="container status-page">
  <div class="header">
    <div>
      <h1>System Status</h1>
      <p class="subtitle">Live availability for undo.is servers and game hosts.</p>
    </div>
    <button
      type="button"
      class="btn btn-secondary"
      onclick={() => fetchStatus(true)}
      disabled={refreshing || loading}
    >
      {refreshing ? "Refreshing..." : "Refresh"}
    </button>
  </div>

  {#if loading && !data}
    <div class="banner loading" role="status" aria-live="polite">Checking system availability...</div>
  {:else if error && !data}
    <div class="banner offline" role="status" aria-live="polite">Unable to reach status API ({error})</div>
  {:else if data}
    <div class="banner {data.overall}" role="status" aria-live="polite">
      <span class="dot" aria-hidden="true"></span>
      <span>{bannerText}</span>
    </div>

    {#if error}
      <p class="refresh-error" role="status" aria-live="polite">
        Unable to refresh status ({error}); showing last known state.
      </p>
    {/if}

    <div class="host-ledger">
      {#each data.hosts as host (host.id)}
        <div class="host-row">
          <div class="host-identity">
            <h2>{host.label}</h2>
            <span class="role">{host.role}</span>
          </div>
          <span class="status-tag {host.status}">
            <span class="dot" aria-hidden="true"></span>
            {host.status === "online" ? "Online" : "Offline"}
          </span>
          <div class="host-uptime">
            <span class="uptime-label">Uptime</span>
            <strong>{formatUptime(host.uptime)}</strong>
          </div>
        </div>
      {/each}
    </div>

    <p class="updated" aria-live="polite">
      Last heartbeat: {formatUpdated(data.updated_at)}
      {#if data.updated_at}
        <span class="relative-time">({formatRelative(data.updated_at, nowTick)})</span>
      {/if}
      {#if data.stale}
        <span class="stale-note">(stale - heartbeat older than 11 minutes)</span>
      {/if}
    </p>
  {/if}
</section>

<style>
  .status-page {
    padding: 3rem 2rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
  }

  .relative-time {
    color: var(--text-secondary);
    margin-left: 0.25rem;
  }

  h1 {
    font-size: clamp(1.85rem, 4vw, 2.5rem);
    line-height: 1.15;
    margin: 0 0 0.5rem;
    color: var(--text-primary);
  }

  .subtitle {
    color: var(--text-secondary);
    margin: 0;
  }

  .banner {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1.15rem;
    border-radius: var(--border-radius);
    font-weight: 600;
    margin-bottom: 1.75rem;
    border: 1px solid var(--border-color);
    background: var(--bg-surface);
  }

  .banner.operational {
    border-color: var(--status-ok-border);
    background: var(--status-ok-bg);
    color: var(--status-ok);
  }

  .banner.degraded {
    border-color: var(--status-warn-border);
    background: var(--status-warn-bg);
    color: var(--status-warn);
  }

  .banner.offline {
    border-color: var(--status-err-border);
    background: var(--status-err-bg);
    color: var(--status-err);
  }

  .host-ledger {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--border-color);
  }

  .host-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto 140px;
    align-items: center;
    gap: 0.75rem 1.5rem;
    padding: 1rem 0.5rem;
    border-bottom: 1px solid var(--border-color);
    transition: background-color 0.15s ease;
  }

  .host-row:hover {
    background: var(--bg-surface-hover);
  }

  .host-identity {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    min-width: 0;
  }

  h2 {
    font-size: 1.05rem;
    margin: 0;
    color: var(--text-primary);
  }

  .role {
    font-size: 0.85rem;
    color: var(--text-muted);
  }

  .status-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.2rem 0.55rem;
    border-radius: var(--border-radius);
    border: 1px solid transparent;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 500;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    justify-self: start;
  }

  .status-tag.online {
    background: var(--status-ok-bg);
    border-color: var(--status-ok-border);
    color: var(--status-ok);
  }

  .status-tag.offline {
    background: var(--status-err-bg);
    border-color: var(--status-err-border);
    color: var(--status-err);
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }

  .host-uptime {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.1rem;
  }

  .uptime-label {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--text-muted);
  }

  .host-uptime strong {
    font-family: var(--font-mono);
    font-size: 0.86rem;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    color: var(--text-primary);
  }

  .updated {
    margin-top: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
  }

  .stale-note,
  .refresh-error {
    color: var(--status-err);
    margin-left: 0.25rem;
  }

  .refresh-error {
    margin: -1.25rem 0 1.5rem;
    font-size: 0.85rem;
  }

  @media (max-width: 640px) {
    .status-page {
      padding: 1.5rem 1rem;
    }

    .host-row {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0.45rem 1rem;
      padding: 0.9rem 0.25rem;
    }

    .host-uptime {
      grid-column: 1 / -1;
      flex-direction: row;
      justify-content: space-between;
      align-items: baseline;
      padding-top: 0.35rem;
      border-top: 1px solid var(--border-color);
    }
  }
</style>
