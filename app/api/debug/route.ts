import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

/** TEMPORARY diagnostic endpoint. Remove after debugging login. */
export async function GET() {
  const cookieStore = await cookies();
  const sbCookies = cookieStore
    .getAll()
    .map((c) => c.name)
    .filter((n) => n.startsWith("sb-"));

  const supabase = await createClient();
  const {
    data: { user },
    error: userErr,
  } = await supabase.auth.getUser();

  let profile = null;
  let profileError: string | null = null;
  if (user) {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, email, role, status")
      .eq("id", user.id)
      .maybeSingle();
    profile = data;
    profileError = error?.message ?? null;
  }

  return NextResponse.json({
    envUrlPresent: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    envAnonPresent: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    envServicePresent: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    sbCookies,
    hasUser: !!user,
    userId: user?.id ?? null,
    userEmail: user?.email ?? null,
    getUserError: userErr?.message ?? null,
    profile,
    profileError,
  });
}
