<script lang="ts">
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import "@fontsource/ibm-plex-serif/latin-600.css";
  import "@fontsource/ibm-plex-sans/latin-400.css";
  import "@fontsource/ibm-plex-sans/latin-500.css";
  import "@fontsource/ibm-plex-sans/latin-600.css";
  import "@fontsource/ibm-plex-mono/latin-400.css";
  import "@fontsource/ibm-plex-mono/latin-500.css";
  import ContactModal from "$lib/components/ContactModal.svelte";
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";
  import { openContactModal } from "$lib/contactModal.svelte";
  import { siteProfile } from "$lib/siteData";
  import { fetchStatus, getStatusSummary } from "$lib/status.svelte";
  import { initTheme } from "$lib/theme.svelte";
  import undoLockupLight from "$lib/undo-lockup-light.png?w=240&format=webp";
  import undoLockupDark from "$lib/undo-lockup.png?w=240&format=webp";
  import "../app.css";
  let { children } = $props();

  const footerStatus = $derived(getStatusSummary());

  onMount(() => {
    initTheme();
    fetchStatus();
  });
</script>

<a href="#main-content" class="skip-link">Skip to main content</a>

<header class="navbar">
  <div class="container nav-container">
    <div class="brand">
      <a href="/" class="brand-link" aria-label="undo.is home">
        <img src={undoLockupLight} alt="undo.is" class="brand-logo logo-light" width="62" height="38" />
        <img src={undoLockupDark} alt="undo.is" class="brand-logo logo-dark" width="62" height="38" />
      </a>
    </div>
    <div class="nav-right">
      <nav class="nav-links" aria-label="Primary">
        <a
          href="/"
          class:active={page.url.pathname === "/"}
          aria-current={page.url.pathname === "/" ? "page" : undefined}
        >Home</a>
        <a
          href="/projects/"
          class:active={page.url.pathname.startsWith("/projects")}
          aria-current={page.url.pathname.startsWith("/projects") ? "page" : undefined}
        >Projects</a>
        <a
          href="/resume/"
          class:active={page.url.pathname.startsWith("/resume")}
          aria-current={page.url.pathname.startsWith("/resume") ? "page" : undefined}
        >Resume</a>
        <a
          href="/status/"
          class:active={page.url.pathname.startsWith("/status")}
          aria-current={page.url.pathname.startsWith("/status") ? "page" : undefined}
        >Status</a>
      </nav>
      <ThemeToggle />
    </div>
  </div>
</header>

<main id="main-content" class="page-content" tabindex="-1">
  {@render children()}
</main>

<footer class="site-footer">
  <div class="container footer-container">
    <div class="footer-meta">
      <span>© {new Date().getFullYear()} {siteProfile.name}</span>
      {#if footerStatus}
        <span class="footer-sep" aria-hidden="true">·</span>
        <a
          href="/status/"
          class="footer-status {footerStatus.overall}"
          aria-label={`Homelab status: ${footerStatus.onlineCount} of ${footerStatus.totalCount} hosts online`}
        >
          <span class="status-dot" aria-hidden="true"></span>
          <span>{footerStatus.onlineCount}/{footerStatus.totalCount} hosts online</span>
        </a>
      {/if}
    </div>
    <div class="footer-links">
      <a href={siteProfile.github} target="_blank" rel="me noopener noreferrer">GitHub</a>
      <a href={siteProfile.linkedin} target="_blank" rel="me noopener noreferrer">LinkedIn</a>
      <button type="button" class="footer-link-btn" onclick={() => openContactModal()}>Contact</button>
    </div>
  </div>
</footer>

<ContactModal />

<style>
  .navbar {
    background: var(--nav-bg);
    border-bottom: 1px solid var(--border-color);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 2rem;
  }

  .brand-link {
    display: flex;
    align-items: center;
    color: var(--text-primary);
  }

  .brand-link:hover {
    color: var(--text-primary);
    opacity: 0.85;
  }

  .brand-logo {
    height: 38px;
    width: auto;
    display: block;
  }

  .logo-dark {
    display: none;
  }

  :global([data-theme="dark"]) .logo-light {
    display: none;
  }

  :global([data-theme="dark"]) .logo-dark {
    display: block;
  }

  .nav-right {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }

  .nav-links {
    display: flex;
    gap: 2rem;
    align-items: center;
  }

  .nav-links a {
    color: var(--text-muted);
    font-weight: 500;
    font-size: 0.92rem;
    padding: 0.4rem 0;
    position: relative;
    border-bottom: 1.5px solid transparent;
    transition: color 0.15s ease, border-color 0.15s ease;
  }

  .nav-links a:hover {
    color: var(--text-primary);
  }

  .nav-links a.active {
    color: var(--text-primary);
    border-bottom-color: var(--accent-color);
  }

  @media (max-width: 640px) {
    .nav-container {
      padding: 0.65rem 0.9rem;
    }

    .brand-logo {
      height: 30px;
    }

    .nav-right {
      gap: 0.55rem;
    }

    .nav-links {
      gap: 0.65rem;
    }

    .nav-links a {
      font-size: 0.84rem;
    }
  }

  @media (max-width: 390px) {
    .nav-container {
      flex-wrap: wrap;
      gap: 0.4rem 0.75rem;
    }

    .nav-right {
      width: 100%;
      justify-content: space-between;
    }
  }

  .page-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  .site-footer {
    border-top: 1px solid var(--border-color);
    color: var(--text-secondary);
    font-size: 0.85rem;
  }

  .footer-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 1rem 2rem;
    flex-wrap: wrap;
  }

  .footer-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.45rem 0.65rem;
  }

  .footer-sep {
    color: var(--text-muted);
  }

  .footer-status {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-variant-numeric: tabular-nums;
    color: var(--text-muted);
    transition: color 0.15s ease;
  }

  .footer-status:hover {
    color: var(--text-primary);
  }

  .footer-status .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .footer-status.operational .status-dot {
    background-color: var(--status-ok);
  }

  .footer-status.degraded .status-dot {
    background-color: var(--status-warn);
  }

  .footer-status.offline .status-dot {
    background-color: var(--status-err);
  }

  .footer-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.25rem;
  }

  .footer-links a,
  .footer-link-btn {
    color: var(--text-secondary);
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .footer-links a:hover,
  .footer-link-btn:hover {
    color: var(--text-primary);
  }

  @media (max-width: 640px) {
    .footer-container {
      padding: 1rem;
    }
  }
</style>
