"use client";

import { useState } from "react";
import Link from "next/link";
import { Home, MessageSquare, Plus, Settings, LogOut } from "lucide-react";
import { signOut } from "@/app/login/actions";
import type { Profile } from "@/lib/types";

/** WordPress-style admin bar: full-width dark strip at the very top. */
export default function Topbar({ profile }: { profile: Profile }) {
  const [open, setOpen] = useState(false);
  const initials = (profile.full_name || profile.email || "A")
    .split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://aisolutionsandautomation.com";

  return (
    <div className="wp-bar">
      <span style={{ display: "grid", placeItems: "center", width: 30 }}>
        <span className="wp-wmark">A</span>
      </span>
      <a href={site} target="_blank" rel="noreferrer"><Home />AISA – AI Solutions &amp; Automation</a>
      <Link href="/admin/comments"><MessageSquare /></Link>
      <Link href="/admin/posts/new"><Plus />New</Link>

      <div style={{ marginLeft: "auto", position: "relative" }}>
        <button onClick={() => setOpen((v) => !v)}>
          Howdy, {profile.full_name || "there"}
          <span className="wp-ava">{initials}</span>
        </button>
        {open && (
          <div style={{
            position: "absolute", right: 0, top: 32, background: "#1d2327",
            minWidth: 160, boxShadow: "0 3px 5px rgba(0,0,0,.2)", zIndex: 60,
          }}>
            <Link href="/admin/settings" style={{ display: "flex", gap: 8, padding: "9px 12px", color: "#c3c4c7" }}>
              <Settings size={15} /> Settings
            </Link>
            <form action={signOut}>
              <button type="submit" style={{
                display: "flex", gap: 8, padding: "9px 12px", width: "100%",
                color: "#c3c4c7", background: "none", border: "none", cursor: "pointer", fontSize: 13,
              }}>
                <LogOut size={15} /> Log Out
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
