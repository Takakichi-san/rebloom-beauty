interface AvatarProps { name: string; color?: string; size?: number; }

export function Avatar({ name, color = "#9c5f6e", size = 44 }: AvatarProps) {
  const initial = (name || "?").trim().charAt(0);
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      background: `color-mix(in oklab, ${color} 18%, #fff)`, color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--serif)", fontWeight: 600, fontSize: size * 0.42,
      border: `1px solid color-mix(in oklab, ${color} 30%, #fff)`,
    }}>{initial}</div>
  );
}
