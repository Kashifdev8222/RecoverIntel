import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createAuthClient, isAdmin } from "@/lib/supabase/server";

/**
 * Verifies the admin session from cookies and redirects to the login page
 * when the visitor is not an authenticated admin.
 *
 * Uses `use cache: private` so the check runs at request time and is never
 * cached on the server — only scoped to the browser's own session.
 */
export async function requireAdmin(): Promise<void> {
  "use cache: private";

  const store = await cookies();
  const access = store.get("ri_access")?.value;
  const refresh = store.get("ri_refresh")?.value;

  const client = createAuthClient();
  let authenticated = false;

  if (access) {
    const { data, error } = await client.auth.getUser(access);
    if (!error && data.user && isAdmin(data.user.app_metadata)) {
      authenticated = true;
    }
  }

  if (!authenticated && refresh) {
    const { data, error } = await client.auth.refreshSession({
      refresh_token: refresh,
    });
    if (
      !error &&
      data.session &&
      data.user &&
      isAdmin(data.user.app_metadata)
    ) {
      // Persist the refreshed tokens back into cookies, then continue.
      redirect(
        `/api/admin/persist?access=${encodeURIComponent(
          data.session.access_token
        )}&refresh=${encodeURIComponent(data.session.refresh_token)}`
      );
    }
  }

  if (!authenticated) {
    redirect("/admin/login");
  }
}
