"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Defers mounting `children` until the wrapper scrolls near the viewport.
 *
 * Used for heavy third-party embeds (GHL form/calendar iframes + their
 * form_embed.js script, which pulls in Maps Places API, ~600KB+ combined)
 * that otherwise load on every page visit regardless of whether the user
 * ever scrolls to them — directly inflating LCP/TBT on /contact and
 * /book-appointment. `rootMargin` pre-loads slightly before the element
 * is actually visible so there's no visible pop-in on a normal scroll.
 */
export function LazyMount({
  children,
  placeholderHeight,
  rootMargin = "400px",
}: {
  children: ReactNode;
  placeholderHeight?: number | string;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Deliberately NOT a lazy initializer here. `typeof IntersectionObserver`
  // is undefined in Node (SSR) and defined in every real browser, so
  // evaluating it in useState's initializer (which runs during SSR too)
  // makes the server always render "visible" while the client's first
  // render always renders the placeholder — a guaranteed hydration
  // mismatch that made React discard the server-rendered GHL form/
  // calendar iframe markup on every load (confirmed via the Next.js dev
  // overlay: "Hydration failed because the server rendered HTML didn't
  // match the client" pointing at this component). `useState(false)` is
  // deterministic across server and client, so there's no mismatch; the
  // IntersectionObserver-unsupported fallback is instead resolved inside
  // the mount effect below, same as before.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      // This is an environment capability check, not a value knowable at
      // render time without risking a server/client mismatch (see note
      // above); it must run post-mount, client-only.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  if (visible) {
    return <>{children}</>;
  }

  return (
    <div
      ref={ref}
      style={placeholderHeight ? { minHeight: placeholderHeight } : undefined}
      aria-hidden="true"
    />
  );
}
