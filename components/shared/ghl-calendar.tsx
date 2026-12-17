"use client";

import Script from "next/script";
import { LazyMount } from "@/components/shared/lazy-mount";

const CALENDAR_HEIGHT = 800;

function GhlCalendarEmbed() {
  return (
    <>
      <iframe
        src="https://api.leadconnectorhq.com/widget/booking/6ESg9e0AUGMHG6F3o64N"
        style={{
          display: "block",
          width: "100%",
          height: CALENDAR_HEIGHT,
          border: "none",
          overflow: "scroll",
        }}
        id="6ESg9e0AUGMHG6F3o64N_1737489225713"
        title="Book an Appointment - Shumaker Roofing"
        loading="lazy"
        aria-label="Appointment Booking Calendar"
      />
      <Script
        src="https://link.msgsndr.com/js/form_embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}

export function GhlCalendar() {
  // Same deferred-mount treatment as GhlForm (see ghl-form.tsx) — the
  // booking iframe + form_embed.js were loading unconditionally on every
  // /book-appointment visit.
  //
  // The wrapper keeps the calendar's space reserved: while sizing the widget,
  // form_embed.js moves the iframe off-screen (position: absolute), which
  // otherwise pulls the content below up the page and then pushes it back
  // (CLS ~0.4).
  return (
    <div style={{ minHeight: CALENDAR_HEIGHT }}>
      <LazyMount placeholderHeight={CALENDAR_HEIGHT}>
        <GhlCalendarEmbed />
      </LazyMount>
    </div>
  );
}
