import type { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
  tone = "royal",
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
  tone?: "royal" | "ocean" | "good" | "warn";
}) {
  const bg: Record<string, string> = {
    royal: "var(--color-ocean-soft)",
    ocean: "var(--color-ocean-soft)",
    good: "var(--color-good-soft)",
    warn: "var(--color-warn-soft)",
  };
  const fg: Record<string, string> = {
    royal: "var(--color-royal)",
    ocean: "var(--color-ocean)",
    good: "var(--color-good)",
    warn: "var(--color-warn)",
  };
  return (
    <div className="card p-5 flex items-center gap-4">
      <div
        className="w-11 h-11 rounded-xl grid place-items-center shrink-0"
        style={{ background: bg[tone], color: fg[tone] }}
      >
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <div className="text-2xl font-bold leading-none" style={{ fontFamily: "var(--font-display)" }}>
          {value}
        </div>
        <div className="text-sm mt-1 truncate" style={{ color: "var(--color-muted)" }}>
          {label}
        </div>
      </div>
    </div>
  );
}
