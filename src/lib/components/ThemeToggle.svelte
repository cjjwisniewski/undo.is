<script lang="ts">
	import { cycleTheme, setTheme, themeState, type ThemePreference } from '$lib/theme.svelte';

	const options: { value: ThemePreference; label: string }[] = [
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'system', label: 'System' }
	];
</script>

<div class="theme-segmented" role="group" aria-label="Color theme">
	{#each options as opt (opt.value)}
		<button
			type="button"
			class="seg-btn"
			class:active={themeState.preference === opt.value}
			aria-pressed={themeState.preference === opt.value}
			aria-label={`${opt.label} theme`}
			title={`${opt.label} theme`}
			onclick={() => setTheme(opt.value)}
		>
			{#if opt.value === 'light'}
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
				</svg>
			{:else if opt.value === 'dark'}
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
				</svg>
			{:else}
				<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<rect x="2.5" y="4" width="19" height="13" rx="1.5" />
					<path d="M8.5 20.5h7M12 17v3.5" />
				</svg>
			{/if}
		</button>
	{/each}
</div>

<button
	type="button"
	class="theme-cycle"
	onclick={cycleTheme}
	aria-label={`Theme: ${themeState.preference} (click to switch)`}
	title={`Theme: ${themeState.preference}`}
>
	{#if themeState.preference === 'light'}
		<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
		</svg>
	{:else if themeState.preference === 'dark'}
		<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		</svg>
	{:else}
		<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<rect x="2.5" y="4" width="19" height="13" rx="1.5" />
			<path d="M8.5 20.5h7M12 17v3.5" />
		</svg>
	{/if}
</button>

<style>
	.theme-segmented {
		display: inline-flex;
		align-items: center;
		gap: 2px;
		padding: 2px;
		background: var(--bg-inset);
		border: 1px solid var(--border-color);
		border-radius: var(--border-radius);
	}

	.seg-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 28px;
		height: 26px;
		padding: 0;
		border: none;
		border-radius: 3px;
		background: transparent;
		color: var(--text-muted);
		cursor: pointer;
		transition: color 0.15s ease, background-color 0.15s ease;
	}

	.seg-btn:hover {
		color: var(--text-primary);
	}

	.seg-btn.active {
		background: var(--bg-elevated);
		color: var(--text-primary);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
	}

	.theme-cycle {
		display: none;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		padding: 0;
		border: 1px solid var(--border-color);
		border-radius: var(--border-radius);
		background: var(--bg-surface);
		color: var(--text-secondary);
		cursor: pointer;
		transition: color 0.15s ease, border-color 0.15s ease;
	}

	.theme-cycle:hover {
		color: var(--text-primary);
		border-color: var(--border-strong);
	}

	@media (max-width: 640px) {
		.theme-segmented {
			display: none;
		}

		.theme-cycle {
			display: inline-flex;
		}
	}
</style>
