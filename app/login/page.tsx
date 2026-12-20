import GoogleButton from "@/components/admin/GoogleButton";
import LoginForm from "@/components/admin/LoginForm";

export const metadata = { title: "Log In · AISA CMS" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://aisolutionsandautomation.com";

  return (
    <main className="wp-login">
      <div className="wp-login-inner">
        <div className="wp-login-logo"><span>A</span></div>

        <div className="google-wrap"><GoogleButton /></div>

        <LoginForm next={next || "/admin"} />

        <div className="login-links">
          <a href="#">Lost your password?</a>
          <a href={site}>← Go to AISA</a>
        </div>
      </div>
    </main>
  );
}
