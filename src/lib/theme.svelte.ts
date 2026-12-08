export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'undo_theme';

function getSystemTheme(): ResolvedTheme {
	if (typeof window === 'undefined' || !window.matchMedia) return 'light';
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function resolveTheme(pref: ThemePreference): ResolvedTheme {
	return pref === 'system' ? getSystemTheme() : pref;
}

function applyTheme(resolved: ResolvedTheme): void {
	if (typeof document === 'undefined') return;
	document.documentElement.setAttribute('data-theme', resolved);
	document.documentElement.style.colorScheme = resolved;
}

export const themeState = $state<{
	preference: ThemePreference;
	resolved: ResolvedTheme;
}>({
	preference: 'system',
	resolved: 'light'
});

let initialized = false;

export function initTheme(): void {
	if (initialized || typeof window === 'undefined') return;
	initialized = true;

	let pref: ThemePreference = 'system';
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'light' || saved === 'dark' || saved === 'system') {
			pref = saved;
		}
	} catch {
		// Ignore storage errors
	}

	themeState.preference = pref;
	themeState.resolved = resolveTheme(pref);
	applyTheme(themeState.resolved);

	const media = window.matchMedia('(prefers-color-scheme: dark)');
	const onChange = () => {
		if (themeState.preference === 'system') {
			themeState.resolved = media.matches ? 'dark' : 'light';
			applyTheme(themeState.resolved);
		}
	};
	media.addEventListener?.('change', onChange);
}

export function setTheme(pref: ThemePreference): void {
	themeState.preference = pref;
	themeState.resolved = resolveTheme(pref);
	applyTheme(themeState.resolved);
	try {
		localStorage.setItem(STORAGE_KEY, pref);
	} catch {
		// Ignore storage errors
	}
}

export function cycleTheme(): void {
	const order: ThemePreference[] = ['light', 'dark', 'system'];
	const next = order[(order.indexOf(themeState.preference) + 1) % order.length];
	setTheme(next);
}
