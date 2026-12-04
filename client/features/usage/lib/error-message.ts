/**
 * Turns an error into a readable message.
 * The chat transport surfaces the raw response body (e.g. '{"error":"..."}'),
 * so try to pull the `error` field out of it.
 */
export function getApiErrorMessage(error: unknown): string {
  const message =
    error instanceof Error ? error.message : "Something went wrong.";

  try {
    const parsed = JSON.parse(message) as { error?: string };
    if (typeof parsed.error === "string") {
      return parsed.error;
    }
  } catch {
    // not JSON, use as is
  }

  return message;
}
