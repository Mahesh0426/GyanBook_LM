import { headers } from "next/headers";
import { authClient } from "./auth-client";

export type Session = typeof authClient.$Infer.Session;

// Fetches the current user's session on the server by forwarding the request cookie
export async function getSession(): Promise<Session | null> {
  const requestHeaders = await headers();
  const cookie = requestHeaders.get("cookie") ?? "";

  // Call the API directly (internal address), not the public URL: a container
  // often can't reach its own public domain.
  const response = await fetch(
    `${process.env.API_URL ?? "http://localhost:8080"}/api/auth/get-session`,
    {
      headers: { cookie },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    return null;
  }

  const data = (await response.json()) as Session | null;
  return data?.user ? data : null;
}
