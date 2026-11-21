export type AnalyticsEvent = 'booking_clicked'

export function track(event: AnalyticsEvent, props: Record<string, string> = {}) {
  if (import.meta.env.DEV) {
    console.info('[analytics]', event, props)
  }
}
