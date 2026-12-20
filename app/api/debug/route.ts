import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient, createAdminClient } from "@/lib/supabase/server";

/** TEMPORARY diagnostic endpoint. Remove after debugging login. */
export async function GET() {
  const cookieStore = await cookies();
  const allCookieNames = cookieStore.getAll().map((c) => c.name);
  const sbCookies = allCookieNames.filter((n) => n.startsWith("sb-"));

  const supabase = await createClient();
  const {
    data: { user },
    error: userErr,
  } = await supabase.auth.getUser();

  // Read profile WITH the user's session (RLS applies)
  let profileViaSession = null;
  let profileViaSessionError: string | null = null;
  if (user) {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, role, status")
      .eq("id", user.id)
      .maybeSingle();
    profileViaSession = data;
    profileViaSessionError = error?.message ?? null;
  }

  // Read the same profile with the service role (bypasses RLS) to compare
  let profileViaAdmin = null;
  let profileViaAdminError: string | null = null;
  if (user) {
    try {
      const admin = createAdminClient();
      const { data, error } = await admin
        .from("profiles")
        .select("id, email, role, status")
        .eq("id", user.id)
        .maybeSingle();
      profileViaAdmin = data;
      profileViaAdminError = error?.message ?? null;
    } catch (e) {
      profileViaAdminError = String(e);
    }
  }

  return NextResponse.json({
    env: {
      urlPresent: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
      anonPresent: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      servicePresent: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    },
    allCookieNames,
    sbCookies,
    hasUser: !!user,
    userId: user?.id ?? null,
    userEmail: user?.email ?? null,
    getUserError: userErr?.message ?? null,
    profileViaSession,
    profileViaSessionError,
    profileViaAdmin,
    profileViaAdminError,
  });
}
