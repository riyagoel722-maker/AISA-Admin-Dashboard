import "../globals.css";
import { requireProfile } from "@/lib/auth/session";
import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireProfile();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Topbar profile={profile} />
      <div style={{ display: "flex", minHeight: "calc(100vh - 32px)" }}>
        <Sidebar role={profile.role} />
        <main className="wp-content">{children}</main>
      </div>
    </div>
  );
}
