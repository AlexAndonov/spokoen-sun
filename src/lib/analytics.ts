export type AnalyticsEvent = 'quiz_started' | 'quiz_completed' | 'booking_clicked'

// Provider not chosen yet. Logs in development; wire up the real call here later.
export function track(event: AnalyticsEvent, props: Record<string, string> = {}) {
  if (import.meta.env.DEV) {
    console.info('[analytics]', event, props)
  }
}
