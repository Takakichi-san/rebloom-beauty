import { Icon } from "./Icon";

type Variant = "primary" | "ghost" | "soft" | "dark";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: string;
  onClick?: () => void;
  full?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({ children, variant = "primary", size = "md", icon, onClick, full, type = "button", disabled }: ButtonProps) {
  const sizes = { sm: { p: "9px 16px", f: 12.5 }, md: { p: "12px 22px", f: 13.5 }, lg: { p: "15px 30px", f: 14.5 } };
  const s = sizes[size];
  const variants = {
    primary: { background: "var(--primary)", color: "#fff", border: "1px solid var(--primary)" },
    ghost:   { background: "transparent", color: "var(--ink)", border: "1px solid var(--line-strong)" },
    soft:    { background: "var(--primary-soft)", color: "var(--primary-deep)", border: "1px solid transparent" },
    dark:    { background: "var(--ink)", color: "#fff", border: "1px solid var(--ink)" },
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{
        ...variants[variant],
        padding: s.p, fontSize: s.f, fontWeight: 500, borderRadius: 4,
        cursor: disabled ? "default" : "pointer",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: 8, width: full ? "100%" : "auto", fontFamily: "var(--sans)",
        transition: "filter .15s, transform .05s",
        whiteSpace: "nowrap", letterSpacing: "0.1em",
        opacity: disabled ? 0.5 : 1,
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.filter = "brightness(0.96)"; }}
      onMouseLeave={e => { e.currentTarget.style.filter = "none"; }}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.98)"; }}
      onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      {icon && <Icon name={icon} size={s.f + 2} />}{children}
    </button>
  );
}
