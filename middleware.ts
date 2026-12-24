import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SITE_URL } from "@/lib/site";

const PUBLIC_HOST = new URL(SITE_URL).host;

/** Paths that work on any address. Everything else is a public page. */
const PRIVATE_PATHS = /^\/(admin|login|api)(\/|$)/;

/**
 * The request handling behind middleware(). Four jobs:
 *   0. Keep public pages on the public address only.
 *   1. Refresh the Supabase auth session cookie.
 *   2. Protect /admin — redirect anonymous users to /login.
 *   3. Serve CMS-managed 301/302 redirects for public paths.
 */
async function handle(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("host") ?? "";
  const isAdminHost = host.startsWith("admin.");

  // One deployment answers on several addresses: the public one, the admin one and
  // Vercel's own *.vercel.app. Public pages must live only on the first, or search
  // engines find copies. Preview deployments (not production) keep working as they are.
  const isExtraAddress = isAdminHost || process.env.VERCEL_ENV === "production";
  const isAdminRoot = isAdminHost && pathname === "/";
  if (isExtraAddress && host !== PUBLIC_HOST && !isAdminRoot && !PRIVATE_PATHS.test(pathname)) {
    return NextResponse.redirect(`${SITE_URL}${pathname}${search}`, 308);
  }

  // Never serve the app on *.vercel.app addresses: send people to the real domain.
  const reqHost = request.headers.get("host") ?? "";
  const path = request.nextUrl.pathname;
  if (reqHost.endsWith(".vercel.app") && !path.startsWith("/api") && !path.startsWith("/auth")) {
    const isAdminPath = path.startsWith("/admin") || path.startsWith("/login");
    const base = isAdminPath
      ? "https://admin.aisolutionsandautomation.com"
      : (process.env.NEXT_PUBLIC_SITE_URL || "https://aisolutionsandautomation.com");
    return NextResponse.redirect(new URL(path + request.nextUrl.search, base), 308);
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options as never)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 1. On the admin subdomain, send the root to the dashboard (not the public site).
  if (isAdminHost && pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = user ? "/admin" : "/login";
    return NextResponse.redirect(url);
  }

  // 2. Guard the admin area.
  if (pathname.startsWith("/admin") && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // 3. CMS redirects (public paths only).
  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api")) {
    const { data: rule } = await supabase
      .from("redirects")
      .select("destination_url, type")
      .eq("source_path", pathname)
      .eq("is_active", true)
      .maybeSingle();

    if (rule) {
      return NextResponse.redirect(
        new URL(rule.destination_url, request.url),
        rule.type === "301" ? 301 : 302
      );
    }
  }

  return response;
}

/**
 * Runs on every request, and keeps the dashboard and its sign-in out of search results.
 *
 * Search engines must be able to fetch a page to see this header, so robots.txt must
 * not block these paths. Public pages never match: on the admin address they redirect.
 */
export async function middleware(request: NextRequest) {
  const response = await handle(request);
  const { pathname } = request.nextUrl;
  const isAdminRoot = pathname === "/" && (request.headers.get("host") ?? "").startsWith("admin.");
  if (isAdminRoot || PRIVATE_PATHS.test(pathname)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  // Skip static assets and image optimisation.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
