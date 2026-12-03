// Types for site/js/events.mjs, so src/sim-events.ts can import it (tsconfig has no allowJs). Not copied to dist (scripts/site/build.mjs).
export function silenced(): boolean;
export function deviceClass(win?: Window): 'phone' | 'tablet' | 'desktop';
export function sourceClass(referrer?: string, host?: string): string;
export function returningBucket(firstSeenDay: number | null, today: number): 'new' | 'week' | 'older';
export function track(name: string, keys?: Record<string, string>, nums?: number[]): boolean;
export function trackVisit(): void;
