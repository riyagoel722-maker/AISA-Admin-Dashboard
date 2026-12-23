import { SITE_URL } from "@/lib/site";
import GoogleButton from "@/components/admin/GoogleButton";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Log In · AISA CMS" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="wp-login">
      <div className="wp-login-inner">
        <div className="wp-login-logo"><span>A</span></div>

        <div className="google-wrap"><GoogleButton /></div>

        <LoginForm next={next || "/admin"} />

        <div className="login-links">
          <a href="#">Lost your password?</a>
          <a href={SITE_URL}>← Go to AISA</a>
        </div>
      </div>
    </main>
  );
}
