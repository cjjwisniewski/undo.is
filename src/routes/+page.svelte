<script lang="ts">
    import { onDestroy } from "svelte";
    import { openContactModal } from "$lib/contactModal.svelte";
    import { jsonLdScript } from "$lib/seo";
    import { selectedWork, siteProfile } from "$lib/siteData";
    import avatarWebp from "$lib/avatar.jpg?w=440&format=webp";
    import avatarJpeg from "$lib/avatar.jpg?w=440&format=jpeg";

    const {
        name,
        domainFocus,
        title,
        email,
        github,
        linkedin,
        description,
        metaDescription,
        employer,
        alumniOf,
        location,
        knowsAbout
    } = siteProfile;

    let copiedEmail = $state(false);
    let copyTimer: ReturnType<typeof setTimeout> | null = null;

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            copiedEmail = true;
            if (copyTimer) clearTimeout(copyTimer);
            copyTimer = setTimeout(() => {
                copiedEmail = false;
                copyTimer = null;
            }, 2000);
        } catch {
            openContactModal();
        }
    }

    onDestroy(() => {
        if (copyTimer) clearTimeout(copyTimer);
    });

    const structuredDataTag = jsonLdScript({
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": "https://www.undo.is/#website",
                url: "https://www.undo.is/",
                name: "undo.is",
                description: metaDescription
            },
            {
                "@type": "ProfilePage",
                "@id": "https://www.undo.is/#profilepage",
                url: "https://www.undo.is/",
                name: "Cameron Wisniewski | Cloud Platform Architect",
                isPartOf: { "@id": "https://www.undo.is/#website" },
                mainEntity: { "@id": "https://www.undo.is/#person" }
            },
            {
                "@type": "Person",
                "@id": "https://www.undo.is/#person",
                name,
                jobTitle: title,
                description: metaDescription,
                url: "https://www.undo.is/",
                email: `mailto:${email}`,
                image: "https://www.undo.is/og-card.png",
                worksFor: {
                    "@type": "Organization",
                    name: employer
                },
                alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: alumniOf
                },
                homeLocation: {
                    "@type": "Place",
                    name: location
                },
                knowsAbout,
                sameAs: [github, linkedin]
            }
        ]
    });
</script>

<svelte:head>
    <title>Cameron Wisniewski | Cloud Platform Architect</title>
    <meta name="description" content={metaDescription} />
    <link rel="canonical" href="https://www.undo.is/" />
    <meta property="og:title" content="Cameron Wisniewski | Cloud Platform Architect" />
    <meta property="og:description" content={metaDescription} />
    <meta property="og:url" content="https://www.undo.is/" />
    <meta name="twitter:title" content="Cameron Wisniewski | Cloud Platform Architect" />
    <meta name="twitter:description" content={metaDescription} />
    <meta name="twitter:url" content="https://www.undo.is/" />
    {@html structuredDataTag}
</svelte:head>

<div class="hero container">
    <div class="hero-stack">
        <section class="profile-hero">
            <div class="avatar-wrap">
                <picture>
                    <source srcset={avatarWebp} type="image/webp" />
                    <img
                        src={avatarJpeg}
                        alt="Cameron Wisniewski"
                        class="avatar"
                        width="200"
                        height="200"
                        fetchpriority="high"
                    />
                </picture>
            </div>

            <div class="info-container">
                <div class="identity">
                    <h1>{name}</h1>
                    <p class="title">{title}</p>
                    <p class="title-domain">{domainFocus}</p>
                </div>

                <p class="description">
                    {description}
                </p>

                <div class="actions">
                    <a href="/resume/" class="btn btn-primary">Resume</a>
                    <a href="/projects/" class="btn btn-secondary">Projects</a>
                    <button type="button" class="btn btn-secondary" onclick={() => openContactModal()}>
                        Contact
                    </button>
                </div>

                <div class="social-links">
                    <a
                        href={github}
                        target="_blank"
                        rel="me noopener noreferrer"
                        class="social-link"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                        GitHub
                    </a>
                    <a
                        href={linkedin}
                        target="_blank"
                        rel="me noopener noreferrer"
                        class="social-link"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                        LinkedIn
                    </a>
                    <button
                        type="button"
                        class="social-link copy-email-btn"
                        class:copied={copiedEmail}
                        onclick={copyEmail}
                        aria-label={copiedEmail ? "Email address copied" : `Copy email address ${email}`}
                    >
                        {#if copiedEmail}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>Copied</span>
                        {:else}
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            <span class="email-label">{email}</span>
                        {/if}
                    </button>
                    <span class="sr-only" aria-live="polite">{copiedEmail ? "Email address copied to clipboard" : ""}</span>
                </div>
            </div>
        </section>

        <section class="work-section" aria-labelledby="selected-work-heading">
            <div class="work-header">
                <h2 id="selected-work-heading">Selected Work</h2>
                <a href="/projects/" class="work-all">All projects →</a>
            </div>

            <div class="work-index">
                {#each selectedWork as item}
                    {#if item.external}
                        <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="work-row"
                        >
                            <span class="work-name">{item.name}</span>
                            <span class="work-summary">{item.summary}</span>
                            <span class="work-meta">
                                <span>{item.meta}</span>
                                <span class="work-arrow" aria-hidden="true">↗</span>
                            </span>
                        </a>
                    {:else}
                        <a href={item.href} class="work-row">
                            <span class="work-name">{item.name}</span>
                            <span class="work-summary">{item.summary}</span>
                            <span class="work-meta">
                                <span>{item.meta}</span>
                                <span class="work-arrow" aria-hidden="true">→</span>
                            </span>
                        </a>
                    {/if}
                {/each}
            </div>
        </section>
    </div>
</div>

<style>
    .hero {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        padding-top: 3rem;
        padding-bottom: 3.5rem;
    }

    .hero-stack {
        display: flex;
        flex-direction: column;
        gap: 3rem;
        width: 100%;
    }

    .profile-hero {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 2.5rem;
        align-items: start;
    }

    .avatar-wrap {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-shrink: 0;
        padding-top: 0.25rem;
    }

    .avatar-wrap picture {
        display: contents;
    }

    .avatar {
        position: relative;
        width: 196px;
        height: auto;
        aspect-ratio: 1 / 1;
        object-fit: cover;
        border-radius: var(--border-radius);
        border: 1px solid var(--border-strong);
    }

    .info-container {
        display: flex;
        flex-direction: column;
        gap: 1.1rem;
        min-width: 0;
    }

    .identity {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
    }

    h1 {
        font-size: clamp(2rem, 4vw, 2.65rem);
        line-height: 1.1;
        color: var(--text-primary);
    }

    .title {
        font-size: clamp(1rem, 2vw, 1.12rem);
        color: var(--text-secondary);
        font-weight: 500;
    }

    .title-domain {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        color: var(--text-muted);
        margin-top: 0.15rem;
    }

    .description {
        font-size: 0.96rem;
        line-height: 1.7;
        max-width: 60ch;
        color: var(--text-secondary);
    }

    .actions {
        display: flex;
        gap: 0.65rem;
        margin-top: 0.15rem;
        flex-wrap: wrap;
    }

    .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.55rem 1.15rem;
        border-radius: var(--border-radius);
        font-weight: 500;
        font-size: 0.88rem;
        transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
        cursor: pointer;
    }

    .btn-primary {
        background-color: var(--btn-primary-bg);
        color: var(--btn-primary-text);
        font-weight: 600;
    }

    .btn-primary:hover {
        background-color: var(--btn-primary-hover);
        color: var(--btn-primary-text);
    }

    .btn-secondary {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        color: var(--text-primary);
    }

    .btn-secondary:hover {
        background-color: var(--bg-surface-hover);
        border-color: var(--border-strong);
        color: var(--text-primary);
    }

    .social-links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem 1.4rem;
        padding-top: 0.4rem;
        align-items: center;
    }

    .social-link {
        display: inline-flex;
        align-items: center;
        gap: 0.45rem;
        color: var(--text-muted);
        font-weight: 500;
        font-size: 0.86rem;
    }

    .social-link svg {
        width: 16px;
        height: 16px;
    }

    .social-link:hover {
        color: var(--text-primary);
    }

    .copy-email-btn {
        background: none;
        border: none;
        padding: 0;
        font: inherit;
        cursor: pointer;
        transition: color 0.15s ease;
    }

    .copy-email-btn .email-label {
        font-family: var(--font-mono);
        font-size: 0.82rem;
    }

    .copy-email-btn.copied {
        color: var(--status-ok);
    }

    .work-section {
        border-top: 1px solid var(--border-color);
        padding-top: 1.75rem;
        display: flex;
        flex-direction: column;
        gap: 1.1rem;
    }

    .work-header {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
    }

    .work-header h2 {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        font-weight: 500;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--text-muted);
    }

    .work-all {
        font-family: var(--font-mono);
        font-size: 0.8rem;
        color: var(--accent-color);
    }

    .work-all:hover {
        color: var(--accent-hover);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .work-index {
        display: flex;
        flex-direction: column;
        border-top: 1px solid var(--border-color);
    }

    .work-row {
        display: grid;
        grid-template-columns: 165px minmax(0, 1fr) auto;
        align-items: baseline;
        gap: 0.45rem 1.5rem;
        padding: 1rem 0.5rem;
        border-bottom: 1px solid var(--border-color);
        color: inherit;
        transition: background-color 0.15s ease;
    }

    .work-row:hover {
        background: var(--bg-surface-hover);
        color: inherit;
    }

    .work-name {
        font-family: var(--font-serif);
        font-size: 1.02rem;
        font-weight: 600;
        color: var(--text-primary);
    }

    .work-summary {
        font-size: 0.9rem;
        line-height: 1.5;
        color: var(--text-secondary);
    }

    .work-meta {
        display: inline-flex;
        align-items: baseline;
        gap: 0.55rem;
        font-family: var(--font-mono);
        font-size: 0.74rem;
        color: var(--text-muted);
        white-space: nowrap;
    }

    .work-arrow {
        color: var(--text-muted);
        transition: color 0.15s ease;
    }

    .work-row:hover .work-arrow {
        color: var(--accent-color);
    }

    @media (max-width: 768px) {
        .profile-hero {
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        .avatar-wrap {
            justify-content: flex-start;
        }

        .avatar {
            width: 140px;
        }

        .work-row {
            grid-template-columns: 1fr;
            gap: 0.35rem;
            padding: 1rem 0.25rem;
        }

        .work-meta {
            padding-top: 0.15rem;
        }
    }

    @media (max-width: 640px) {
        .hero {
            padding-top: 1.75rem;
            padding-bottom: 2.5rem;
        }

        .hero-stack {
            gap: 2.25rem;
        }

        .actions {
            flex-direction: column;
            width: 100%;
        }

        .actions .btn {
            width: 100%;
            min-height: 44px;
        }

        .social-link {
            min-height: 44px;
        }
    }
</style>
