"use client";

import Link from "next/link";
import posthog from "posthog-js";
import type { ComponentProps } from "react";

type TrackingProps = {
  event: string;
  properties?: Record<string, string | number | boolean>;
};

/** Anchor that captures a PostHog event when clicked. */
export function TrackedAnchor({
  event,
  properties,
  onClick,
  ...props
}: TrackingProps & ComponentProps<"a">) {
  return (
    <a
      {...props}
      onClick={(e) => {
        posthog.capture(event, properties);
        onClick?.(e);
      }}
    />
  );
}

/** next/link that captures a PostHog event when clicked. */
export function TrackedLink({
  event,
  properties,
  onClick,
  ...props
}: TrackingProps & ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        posthog.capture(event, properties);
        onClick?.(e);
      }}
    />
  );
}
