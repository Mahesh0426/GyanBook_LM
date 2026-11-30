import { redirect } from "next/navigation";
import { authRoutes } from "./auth-routes";
import { getSession } from "./auth-server";

// redirects to dashboard if there is a session.
export async function unauth() {
  const session = await getSession();

  if (session) {
    redirect(authRoutes.dashboard);
  }
}
