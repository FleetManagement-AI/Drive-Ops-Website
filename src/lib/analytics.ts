import { canonicalPath } from "../config/paths"

export function trackCta(event: MouseEvent) {
  const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]")
  if (!anchor || document.documentElement.dataset.exporting || !window.gtag) return
  const url = new URL(anchor.href, window.location.origin)
  const host = url.hostname
  const pathName = url.pathname
  const isApp = host === "app.driveopsfleet.com"
  const isWhatsApp = host.includes("whatsapp.com") || host === "wa.me"
  const type = isApp && pathName.startsWith("/signup")
    ? "signup"
    : isApp && pathName.startsWith("/login")
      ? "login"
      : isWhatsApp
        ? "whatsapp"
        : url.origin === window.location.origin && canonicalPath(pathName) === "/contact/"
          ? "contact"
          : url.origin === window.location.origin && canonicalPath(pathName) === "/pricing/"
            ? "pricing"
            : null
  if (!type) return
  const path = canonicalPath(window.location.pathname)
  const topic = /compliance/.test(path) ? "compliance" : /fuel|fleet-expenses/.test(path) ? "fuel" : /review/.test(path) ? "reviews" : "general"
  window.gtag("event", "marketing_cta_click", { page_path: path, topic, cta_type: type, destination: url.href })
}
