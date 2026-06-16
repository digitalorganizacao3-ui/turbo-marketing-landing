// Helper de tracking unificado: envia eventos para dataLayer (GTM),
// Google Ads/GA (gtag) e TikTok (ttq) quando disponíveis. Seguro no SSR.

export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return
  const w = window as unknown as {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    ttq?: { track?: (name: string, params?: Record<string, unknown>) => void }
  }

  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ event, ...params })

  if (typeof w.gtag === "function") {
    w.gtag("event", event, params)
  }

  if (w.ttq && typeof w.ttq.track === "function") {
    w.ttq.track(event, params)
  }
}
