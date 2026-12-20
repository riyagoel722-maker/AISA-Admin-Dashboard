"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

/**
 * Client-side sign-in. The browser Supabase client writes the session cookie
 * directly, then a full navigation to /admin lets the middleware read it —
 * avoids the server-action cookie timing issue that caused a redirect loop.
 */
export default function LoginForm({ next }: { next: string }) {
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }
    // Full navigation so the middleware sees the freshly-set cookie.
    window.location.assign(next || "/admin");
  }

  return (
    <form onSubmit={onSubmit} className="login-box">
      {error && <div className="login-msg err">{error}</div>}

      <label className="label" htmlFor="user">Username or Email Address</label>
      <input className="field" id="user" name="email" type="text" required autoComplete="username" />

      <label className="label" htmlFor="password" style={{ marginTop: 16 }}>Password</label>
      <div className="pw-wrap">
        <input
          className="field"
          id="password"
          name="password"
          type={show ? "text" : "password"}
          required
          autoComplete="current-password"
        />
        <button
          type="button"
          className="pw-eye"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>

      <div className="login-row">
        <label className="remember">
          <input type="checkbox" name="remember" /> Remember Me
        </label>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Log In"}
        </button>
      </div>
    </form>
  );
}
