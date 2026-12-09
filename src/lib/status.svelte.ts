export interface HostStatus {
	id: string;
	label: string;
	role: string;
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
}

const STATUS_API_URL = 'https://status.undo.is/api/status';
const CACHE_TTL_MS = 15_000;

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

export function getStatusSummary(): StatusSummary | null {
	const payload = statusStore.data;
	if (!payload || !Array.isArray(payload.hosts) || payload.hosts.length === 0) {
		return null;
	}
	const totalCount = payload.hosts.length;
	const onlineCount = payload.hosts.filter((h) => h.status === 'online').length;
	const overall =
		payload.overall === 'operational' ||
		payload.overall === 'degraded' ||
		payload.overall === 'offline'
			? payload.overall
			: 'offline';
	return { overall, onlineCount, totalCount };
}

export async function fetchStatus(options: { manual?: boolean; force?: boolean } = {}): Promise<void> {
	const { manual = false, force = false } = options;

	if (!force && !manual && statusStore.data && Date.now() - statusStore.lastFetchedAt < CACHE_TTL_MS) {
		statusStore.loading = false;
		return;
	}

	if (inFlight) {
		return inFlight;
	}

	if (manual) {
		statusStore.refreshing = true;
	}

	inFlight = (async () => {
		try {
			const res = await fetch(STATUS_API_URL, { cache: 'no-store' });
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			statusStore.data = (await res.json()) as StatusPayload;
			statusStore.lastFetchedAt = Date.now();
			statusStore.error = null;
		} catch (err) {
			statusStore.error = err instanceof Error ? err.message : 'Failed to load status';
		} finally {
			statusStore.loading = false;
			statusStore.refreshing = false;
			inFlight = null;
		}
	})();

	return inFlight;
}
