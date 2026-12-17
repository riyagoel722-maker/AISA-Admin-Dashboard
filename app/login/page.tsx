import { signIn } from "./actions";
import GoogleButton from "@/components/admin/GoogleButton";
import PasswordField from "@/components/admin/PasswordField";

export const metadata = { title: "Log In · AISA CMS" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; notice?: string; next?: string }>;
}) {
  const { error, notice, next } = await searchParams;
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://aisolutionsandautomation.com";

  return (
    <main className="wp-login">
      <div className="wp-login-inner">
        <div className="wp-login-logo"><span>A</span></div>

        <div className="google-wrap"><GoogleButton /></div>

        {error && <div className="login-msg err">{error}</div>}
        {notice && <div className="login-msg ok">{notice}</div>}

        <form action={signIn} className="login-box">
          <input type="hidden" name="next" value={next || "/admin"} />
          <label className="label" htmlFor="user">Username or Email Address</label>
          <input className="field" id="user" name="email" type="text" required autoComplete="username" />

          <label className="label" htmlFor="password" style={{ marginTop: 16 }}>Password</label>
          <PasswordField />

          <div className="login-row">
            <label className="remember">
              <input type="checkbox" name="remember" /> Remember Me
            </label>
            <button className="btn btn-primary" type="submit">Log In</button>
          </div>
        </form>

        <div className="login-links">
          <a href="#">Lost your password?</a>
          <a href={site}>← Go to AISA</a>
        </div>
      </div>
    </main>
  );
}
