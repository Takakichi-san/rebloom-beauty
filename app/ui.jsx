// ===== BIEN — 共通UIコンポーネント =====
const { useState } = React;

// ロゴ：ReBloom Beauty。花ひらくモチーフ
function Logo({ size = 26, light = false }) {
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
      <span style={{ fontFamily: "var(--display)", fontSize: size * 0.92, fontWeight: 500, letterSpacing: "0.12em", color: ink, lineHeight: 1 }}>ReBloom<span style={{ color: "var(--primary)", marginLeft: 5, fontWeight: 400 }}>Beauty</span></span>
    </div>
  );
}

// アイコン（細線・機能的）
function Icon({ name, size = 18, color = "currentColor", stroke = 1.6 }) {
  const p = {
    search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
    pin: <><path d="M12 21s-6.5-6-6.5-11A6.5 6.5 0 0112 3.5 6.5 6.5 0 0118.5 10c0 5-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
    yen: <><path d="M12 4l-4 6h8l-4-6z" /><path d="M12 10v9" /><path d="M8 13h8M8 16h8" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
    heart: <path d="M12 20s-7-4.4-7-9.5A3.8 3.8 0 0112 8a3.8 3.8 0 017 2.5C19 15.6 12 20 12 20z" />,
    chat: <path d="M20 12a7.5 7.5 0 01-10.6 6.8L4 20l1.2-4.2A7.5 7.5 0 1120 12z" />,
    check: <path d="M5 12.5l4.5 4.5L19 7" />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5" /></>,
    bell: <><path d="M6 9a6 6 0 0112 0c0 5 1.5 6 1.5 6h-15S6 14 6 9z" /><path d="M10 19a2 2 0 004 0" /></>,
    bookmark: <path d="M7 4h10v16l-5-3.5L7 20z" />,
    filter: <path d="M4 6h16M7 12h10M10 18h4" />,
    sparkle: <path d="M12 4l1.7 4.8L18 10.5l-4.3 1.7L12 17l-1.7-4.8L6 10.5l4.3-1.7z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    cal: <><rect x="4" y="5.5" width="16" height="15" rx="2" /><path d="M4 10h16M8 3v5M16 3v5" /></>,
    doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 13h5M10 16h5" /></>,
    send: <path d="M5 12l15-7-4 15-4-6-7-2z" />,
    star: <path d="M12 4l2.3 5.2 5.7.5-4.3 3.8 1.3 5.6L12 16.8 7 19.4l1.3-5.6L4 10l5.7-.5z" />,
    badge: <><circle cx="12" cy="9" r="5.5" /><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5" /></>,
  }[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">{p}</svg>
  );
}

function Button({ children, variant = "primary", size = "md", icon, onClick, full, type }) {
  const sizes = { sm: { p: "9px 16px", f: 12.5 }, md: { p: "12px 22px", f: 13.5 }, lg: { p: "15px 30px", f: 14.5 } };
  const s = sizes[size];
  const variants = {
    primary: { background: "var(--primary)", color: "#fff", border: "1px solid var(--primary)" },
    ghost:   { background: "transparent", color: "var(--ink)", border: "1px solid var(--line-strong)" },
    soft:    { background: "var(--primary-soft)", color: "var(--primary-deep)", border: "1px solid transparent" },
    dark:    { background: "var(--ink)", color: "#fff", border: "1px solid var(--ink)" },
  };
  return (
    <button type={type} onClick={onClick} style={{
      ...variants[variant], padding: s.p, fontSize: s.f, fontWeight: 500, borderRadius: 4,
      cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center",
      gap: 8, width: full ? "100%" : "auto", fontFamily: "var(--sans)", transition: "filter .15s, transform .05s",
      whiteSpace: "nowrap", letterSpacing: "0.1em",
    }}
      onMouseEnter={e => e.currentTarget.style.filter = "brightness(0.96)"}
      onMouseLeave={e => e.currentTarget.style.filter = "none"}
      onMouseDown={e => e.currentTarget.style.transform = "scale(0.98)"}
      onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}>
      {icon && <Icon name={icon} size={s.f + 2} />}{children}
    </button>
  );
}

function Tag({ children, tone = "default" }) {
  const tones = {
    default: { bg: "transparent", fg: "var(--muted)", bd: "var(--line-strong)" },
    accent:  { bg: "var(--primary-soft)", fg: "var(--primary-deep)", bd: "transparent" },
    new:     { bg: "transparent", fg: "var(--primary-deep)", bd: "color-mix(in oklab, var(--primary) 45%, transparent)" },
    warn:    { bg: "transparent", fg: "#9c7a3f", bd: "color-mix(in oklab, #9c7a3f 40%, transparent)" },
  };
  const t = tones[tone];
  return (
    <span style={{
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`, fontSize: 11.5, fontWeight: 500, padding: "4px 12px",
      borderRadius: 999, display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap", letterSpacing: "0.08em",
    }}>{children}</span>
  );
}

function Avatar({ name, color = "#9c5f6e", size = 44 }) {
  const initial = (name || "?").trim().charAt(0);
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      background: `color-mix(in oklab, ${color} 18%, #fff)`, color: color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "var(--serif)", fontWeight: 600, fontSize: size * 0.42,
      border: `1px solid color-mix(in oklab, ${color} 30%, #fff)`,
    }}>{initial}</div>
  );
}

// 画像プレースホルダ（ストライプ＋説明）
function Placeholder({ label, h = 180, radius = 14 }) {
  return (
    <div style={{
      height: h, borderRadius: radius, position: "relative", overflow: "hidden",
      background: "repeating-linear-gradient(135deg, var(--surface-2), var(--surface-2) 11px, color-mix(in oklab, var(--primary) 6%, var(--surface-2)) 11px, color-mix(in oklab, var(--primary) 6%, var(--surface-2)) 22px)",
      border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <span style={{ fontFamily: "var(--mono)", fontSize: 11.5, color: "var(--muted)", background: "var(--surface)", padding: "4px 10px", borderRadius: 6, letterSpacing: "0.02em" }}>{label}</span>
    </div>
  );
}

function MatchRing({ value, size = 46 }) {
  const r = (size - 6) / 2, c = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--line)" strokeWidth="3" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--primary)" strokeWidth="3"
          strokeDasharray={c} strokeDashoffset={c * (1 - value/100)} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
        <span style={{ fontSize: size * 0.3, fontWeight: 700, color: "var(--primary-deep)", fontFamily: "var(--sans)" }}>{value}</span>
      </div>
    </div>
  );
}

Object.assign(window, { Logo, Icon, Button, Tag, Avatar, Placeholder, MatchRing });
