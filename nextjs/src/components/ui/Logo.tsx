interface LogoProps { size?: number; light?: boolean; }

export function Logo({ size = 26, light = false }: LogoProps) {
  const ink = light ? "#fff" : "var(--ink)";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
        <g stroke="var(--primary)" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M14 14c0-3.2 1.2-5.6 0-8.2-1.2 2.6 0 5 0 8.2z" fill="color-mix(in oklab, var(--primary) 16%, #fff)" />
          <path d="M14 14c2.8-1.6 4.2-3.8 6.6-4.6-1 2.5-3.8 3.4-6.6 4.6z" fill="color-mix(in oklab, var(--primary) 16%, #fff)" />
          <path d="M14 14c-2.8-1.6-4.2-3.8-6.6-4.6 1 2.5 3.8 3.4 6.6 4.6z" fill="color-mix(in oklab, var(--primary) 16%, #fff)" />
          <path d="M14 14c2.4 2.2 3 4.8 5.4 6.4-.4-2.7-2.8-4.6-5.4-6.4z" fill="color-mix(in oklab, var(--primary) 16%, #fff)" />
          <path d="M14 14c-2.4 2.2-3 4.8-5.4 6.4.4-2.7 2.8-4.6 5.4-6.4z" fill="color-mix(in oklab, var(--primary) 16%, #fff)" />
        </g>
        <circle cx="14" cy="14" r="1.7" fill="var(--primary)" />
      </svg>
      <span style={{
        fontFamily: "var(--display)", fontSize: size * 0.92, fontWeight: 500,
        letterSpacing: "0.12em", color: ink, lineHeight: 1,
      }}>
        ReBloom<span style={{ color: "var(--primary)", marginLeft: 5, fontWeight: 400 }}>Beauty</span>
      </span>
    </div>
  );
}
