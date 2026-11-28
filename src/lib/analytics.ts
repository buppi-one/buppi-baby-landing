/** gtag.js is loaded by the root layout; absent when a blocker removes it. */
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void };

/** Sends a GA4 event, with the page it happened on. A no-op without gtag. */
export function track(event: string, params: Record<string, string | number> = {}): void {
  (window as AnalyticsWindow).gtag?.("event", event, { page_path: window.location.pathname, ...params });
}
