export interface HostStatus {
	id: string;
	label: string;
	role: string;
	core?: boolean;
	status: 'online' | 'offline';
	uptime: number | null;
}

export interface StatusPayload {
	overall: 'operational' | 'degraded' | 'offline';
	stale: boolean;
	updated_at: number | null;
	hosts: HostStatus[];
}

export interface StatusSummary {
	overall: 'operational' | 'degraded' | 'offline';
	onlineCount: number;
	totalCount: number;
	coreOnlineCount: number;
	coreTotalCount: number;
	standbyCount: number;
	label: string;
	ariaLabel: string;
}

const STATUS_API_URL = '/api/status';
const CACHE_TTL_MS = 30_000;
const REQUEST_TIMEOUT_MS = 8_000;
const SESSION_CACHE_KEY = 'undo_status_cache_v1';

export const statusStore = $state<{
	data: StatusPayload | null;
	loading: boolean;
	refreshing: boolean;
	error: string | null;
	lastFetchedAt: number;
}>({
	data: null,
	loading: true,
	refreshing: false,
	error: null,
	lastFetchedAt: 0
});

let inFlight: Promise<void> | null = null;

function readSessionCache(): { data: StatusPayload; fetchedAt: number } | null {
	if (typeof sessionStorage === 'undefined') return null;
	try {
		const raw = sessionStorage.getItem(SESSION_CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as { data?: StatusPayload; fetchedAt?: number };
		if (
			parsed?.data &&
			typeof parsed.fetchedAt === 'number' &&
			Date.now() - parsed.fetchedAt < CACHE_TTL_MS
		) {
			return { data: parsed.data, fetchedAt: parsed.fetchedAt };
		}
	} catch {
		// Ignore storage errors
	}
	return null;
}

function writeSessionCache(data: StatusPayload, fetchedAt: number): void {
	if (typeof sessionStorage === 'undefined') return;
	try {
		sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify({ data, fetchedAt }));
	} catch {
		// Ignore storage errors
	}
}

export function getStatusSummary(): StatusSummary | null {
	const payload = statusStore.data;
	if (!payload || !Array.isArray(payload.hosts) || payload.hosts.length === 0) {
		return null;
	}
	const totalCount = payload.hosts.length;
	const onlineCount = payload.hosts.filter((h) => h.status === 'online').length;
	const coreHosts = payload.hosts.filter((h) => h.core !== false);
	const coreTotalCount = coreHosts.length;
	const coreOnlineCount = coreHosts.filter((h) => h.status === 'online').length;
	const standbyCount = payload.hosts.filter(
		(h) => h.core === false && h.status !== 'online'
	).length;
	const overall =
		payload.overall === 'operational' ||
		payload.overall === 'degraded' ||
		payload.overall === 'offline'
			? payload.overall
			: 'offline';
	const label =
		coreTotalCount > 0
			? `${coreOnlineCount}/${coreTotalCount} core online`
			: `${onlineCount}/${totalCount} hosts online`;
	const standbyNote = standbyCount > 0 ? ` (${standbyCount} on-demand standby)` : '';
	const ariaLabel =
		coreTotalCount > 0
			? `Homelab status: ${coreOnlineCount} of ${coreTotalCount} core hosts online${standbyNote}`
			: `Homelab status: ${onlineCount} of ${totalCount} hosts online`;
	return {
		overall,
		onlineCount,
		totalCount,
		coreOnlineCount,
		coreTotalCount,
		standbyCount,
		label,
		ariaLabel
	};
}

export async function fetchStatus(options: { manual?: boolean; force?: boolean } = {}): Promise<void> {
	const { manual = false, force = false } = options;

	if (!force && !manual) {
		if (statusStore.data && Date.now() - statusStore.lastFetchedAt < CACHE_TTL_MS) {
			statusStore.loading = false;
			return;
		}
		const cached = readSessionCache();
		if (cached) {
			statusStore.data = cached.data;
			statusStore.lastFetchedAt = cached.fetchedAt;
			statusStore.loading = false;
			statusStore.error = null;
			return;
		}
	}

	if (inFlight) {
		return inFlight;
	}

	if (manual) {
		statusStore.refreshing = true;
	}

	inFlight = (async () => {
		const controller = new AbortController();
		const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
		try {
			const url = manual ? `${STATUS_API_URL}?ts=${Date.now()}` : STATUS_API_URL;
			const res = await fetch(url, {
				cache: manual ? 'no-store' : 'default',
				signal: controller.signal
			});
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			const payload = (await res.json()) as StatusPayload;
			const now = Date.now();
			statusStore.data = payload;
			statusStore.lastFetchedAt = now;
			statusStore.error = null;
			writeSessionCache(payload, now);
		} catch (err) {
			statusStore.error = controller.signal.aborted
				? 'Request timed out'
				: err instanceof Error
					? err.message
					: 'Failed to load status';
		} finally {
			clearTimeout(timeoutId);
			statusStore.loading = false;
			statusStore.refreshing = false;
			inFlight = null;
		}
	})();

	return inFlight;
}
