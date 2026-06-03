interface PlaceholderProps { label?: string; h?: number; radius?: number; }

export function Placeholder({ label = "photo", h = 180, radius = 14 }: PlaceholderProps) {
  return (
    <div style={{
      height: h, borderRadius: radius, position: "relative", overflow: "hidden",
      background: "repeating-linear-gradient(135deg, var(--surface-2), var(--surface-2) 11px, color-mix(in oklab, var(--primary) 6%, var(--surface-2)) 11px, color-mix(in oklab, var(--primary) 6%, var(--surface-2)) 22px)",
      border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--muted)", background: "var(--surface)", padding: "4px 10px", borderRadius: 6 }}>{label}</span>
    </div>
  );
}
