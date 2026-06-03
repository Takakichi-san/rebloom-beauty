export function DrawerBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 12px", fontSize: 12.5, fontWeight: 600, color: "var(--muted)", letterSpacing: "0.1em" }}>{title}</h3>
      {children}
    </div>
  );
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 14, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
      <span style={{ fontSize: 12.5, color: "var(--muted)", letterSpacing: "0.06em" }}>{label}</span>
      <span style={{ fontSize: 13.5, color: "var(--ink)", letterSpacing: "0.03em" }}>{value}</span>
    </div>
  );
}
