type Tone = "default" | "accent" | "new" | "warn";

interface TagProps { children: React.ReactNode; tone?: Tone; }

export function Tag({ children, tone = "default" }: TagProps) {
  const tones = {
    default: { bg: "transparent", fg: "var(--muted)", bd: "var(--line-strong)" },
    accent:  { bg: "var(--primary-soft)", fg: "var(--primary-deep)", bd: "transparent" },
    new:     { bg: "transparent", fg: "var(--primary-deep)", bd: "color-mix(in oklab, var(--primary) 45%, transparent)" },
    warn:    { bg: "transparent", fg: "#9c7a3f", bd: "color-mix(in oklab, #9c7a3f 40%, transparent)" },
  };
  const t = tones[tone];
  return (
    <span style={{
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`,
      fontSize: 11.5, fontWeight: 500, padding: "4px 12px",
      borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 4,
      whiteSpace: "nowrap", letterSpacing: "0.08em",
    }}>{children}</span>
  );
}
