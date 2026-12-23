export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { logToPostHog, flushPostHogLogs } = await import("./lib/posthog-logger");

    // Emit and move on: never wait on delivery while booting
    logToPostHog("portfolio server started", {
      node_env: process.env.NODE_ENV ?? "development",
    });

    // Flush only at shutdown
    process.once("SIGTERM", () => {
      logToPostHog("portfolio server shutting down", { signal: "SIGTERM" });
      void flushPostHogLogs();
    });
  }
}
