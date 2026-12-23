import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { SeverityNumber, type AnyValueMap, type Logger } from "@opentelemetry/api-logs";
import { resourceFromAttributes } from "@opentelemetry/resources";

// Dedicated PostHog logs exporter. Only lines emitted through `logToPostHog`
// are exported; the app's existing console/other logging is not touched.

const SERVICE_NAME = "portfolio";

let provider: LoggerProvider | null = null;
let logger: Logger | null = null;
let initialized = false;

function init() {
  if (initialized) return;
  initialized = true;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  if (!token || !host) {
    if (process.env.NODE_ENV !== "production") {
      const missing = !token ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN" : "NEXT_PUBLIC_POSTHOG_HOST";
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      );
    }
    return;
  }

  provider = new LoggerProvider({
    resource: resourceFromAttributes({
      "service.name": SERVICE_NAME,
      "deployment.environment": process.env.NODE_ENV ?? "development",
    }),
    processors: [
      new BatchLogRecordProcessor(
        {
          exporter: new OTLPLogExporter({
            url: `${host.replace(/\/+$/, "")}/i/v1/logs`,
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }),
          scheduledDelayMillis: 2000,
        },
      ),
    ],
  });
  // Take the logger from the provider we built, not the global logs API
  logger = provider.getLogger(SERVICE_NAME);
}

/** Emit one log line to PostHog. No-op when PostHog is not configured; never throws. */
export function logToPostHog(
  body: string,
  attributes: AnyValueMap = {},
  severity: "info" | "warn" | "error" = "info",
) {
  try {
    init();
    logger?.emit({
      body,
      severityNumber:
        severity === "error"
          ? SeverityNumber.ERROR
          : severity === "warn"
            ? SeverityNumber.WARN
            : SeverityNumber.INFO,
      severityText: severity.toUpperCase(),
      attributes,
    });
  } catch {
    // Logging must never affect the app
  }
}

/** Best-effort flush with a short timeout; intended for shutdown only. */
export async function flushPostHogLogs(timeoutMs = 2000) {
  if (!provider) return;
  try {
    await Promise.race([
      provider.forceFlush(),
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    // ignore delivery errors
  }
}
