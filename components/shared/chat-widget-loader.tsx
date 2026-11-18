"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Loads GHL's site-wide floating chat widget (widgets.leadconnectorhq.com).
 *
 * Measured root cause of the repeated-Turnstile-challenge bug on /contact:
 * this loader's own bootstrap re-scans the whole document for LeadConnector
 * iframes and re-initializes any it finds. On routes that already embed a
 * dedicated GHL form/calendar (GhlForm / GhlCalendar), that re-init fires a
 * *second* copy of the embed's Cloudflare Turnstile challenge a couple of
 * seconds after the first — confirmed via injected DOM instrumentation: the
 * inline form iframe is appended once at ~240ms (our own lazy mount) and a
 * second time at ~2.3s, immediately after this loader script finishes.
 *
 * Those routes already have an on-screen lead-capture widget, so the
 * floating chat bubble is redundant there — skip loading it on exactly the
 * routes where it collides with a page-dedicated embed, keep it everywhere
 * else.
 */
const SKIP_ROUTES = ["/contact", "/book-appointment"];

export function ChatWidgetLoader() {
  const pathname = usePathname();
  if (SKIP_ROUTES.includes(pathname)) return null;

  return (
    <Script
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="69b4bc502e3176149257552e"
      strategy="lazyOnload"
    />
  );
}
