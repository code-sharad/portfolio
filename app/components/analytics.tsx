"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function AnalyticsClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const el = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-analytics-event]"
      );
      if (!el || !process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN) return;

      const { analyticsEvent, analyticsLocation, analyticsPlatform, analyticsSlug } =
        el.dataset;
      if (!analyticsEvent) return;

      posthog.capture(
        analyticsEvent,
        {
          ...(analyticsLocation && { location: analyticsLocation }),
          ...(analyticsPlatform && { platform: analyticsPlatform }),
          ...(analyticsSlug && { slug: analyticsSlug }),
        },
        { transport: "sendBeacon", send_instantly: true }
      );
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
