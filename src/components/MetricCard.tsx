import { ReactNode } from "react";
export function MetricCard({ label, value, note, icon, tone = "green" }: {
  label: string; value: string; note: ReactNode; icon: ReactNode; tone?: "green" | "blue" | "amber" | "violet";
}) {
  return <article className="metric-card">
    <div className="metric-top"><span>{label}</span><span className={`metric-icon ${tone}`}>{icon}</span></div>
    <strong>{value}</strong><small>{note}</small>
  </article>;
}
