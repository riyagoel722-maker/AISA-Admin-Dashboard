"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft } from "lucide-react";
import { NAV } from "./nav";
import type { UserRole } from "@/lib/types";

export default function Sidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const visible = NAV.filter((i) => !i.roles || i.roles.includes(role));

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <nav className={`wp-menu ${collapsed ? "collapsed" : ""}`}>
      {visible.map((item, idx) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        const prevGroup = idx > 0 ? visible[idx - 1].group : item.group;
        const sep = idx > 0 && item.group !== prevGroup;

        return (
          <div key={item.href}>
            {sep && <div className="wp-sep" />}
            <div className="wp-item">
              <Link href={item.href} className={`wp-mi ${active ? "cur" : ""}`}>
                <Icon />
                <span className="wp-label">{item.label}</span>
                {item.cap ? <span className="wp-cap">{item.cap}</span> : null}
              </Link>
              {/* Hover fly-out for non-active items. Beside the link, not inside it: links
                  within links are invalid and make React rebuild the page after it loads. */}
              {!active && item.sub && (
                <div className="wp-flyout">
                  <div className="fh">{item.label}</div>
                  {item.sub.map((s, i) => (
                    <Link key={i} href={s.href}>{s.label}</Link>
                  ))}
                </div>
              )}
            </div>
            {/* inline submenu for the active item */}
            {active && item.sub && (
              <div className="wp-sub">
                {item.sub.map((s, i) => (
                  <Link key={i} href={s.href} className={pathname === s.href ? "cur" : ""}>
                    {s.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div className="wp-sep" />
      <button className="wp-mi wp-collapse" onClick={() => setCollapsed((v) => !v)} style={{ width: "100%" }}>
        <ChevronsLeft style={{ transform: collapsed ? "rotate(180deg)" : "none" }} />
        <span className="wp-label">Collapse menu</span>
      </button>
    </nav>
  );
}
