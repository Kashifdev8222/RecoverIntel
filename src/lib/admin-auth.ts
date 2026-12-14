import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAuthClient, isAdmin } from "@/lib/supabase/server";

export type AdminSessionResult = {
  authenticated: boolean;
  /** When set, the session was refreshed and tokens must be persisted. */
  refreshRedirect?: string;
};

/**
 * Verifies the admin session from cookies. Used by route handlers and
 * server actions (request-time, never prerendered).
 */
export async function verifyAdminSession(): Promise<AdminSessionResult> {
  const store = await cookies();
  const access = store.get("ri_access")?.value;
  const refresh = store.get("ri_refresh")?.value;

  const client = createAuthClient();

  if (access) {
    const { data, error } = await client.auth.getUser(access);
    if (!error && data.user && isAdmin(data.user.app_metadata)) {
      return { authenticated: true };
    }
  }

  if (refresh) {
    const { data, error } = await client.auth.refreshSession({
      refresh_token: refresh,
    });
    if (
      !error &&
      data.session &&
      data.user &&
      isAdmin(data.user.app_metadata)
    ) {
      return {
        authenticated: true,
        refreshRedirect: `/api/admin/persist?access=${encodeURIComponent(
          data.session.access_token
        )}&refresh=${encodeURIComponent(data.session.refresh_token)}`,
      };
    }
  }

  return { authenticated: false };
}

/**
 * Layout guard: redirects to the login page when the visitor is not an
 * authenticated admin. Uses `use cache: private` so the check runs at
 * request time and is never cached on the server.
 */
export async function requireAdmin(): Promise<void> {
  "use cache: private";

  const result = await verifyAdminSession();
  if (result.refreshRedirect) {
    redirect(result.refreshRedirect);
  }
  if (!result.authenticated) {
    redirect("/admin/login");
  }
}
