import type { CSSProperties, ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";

/** 認証画面の共通レイアウト。デザイントークンに準拠。 */
export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "grid",
        placeItems: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          background: "var(--surface)",
          border: "1px solid var(--line)",
          borderRadius: 18,
          padding: "34px 30px",
          boxShadow: "0 24px 60px -30px rgba(44,44,42,.25)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <Logo />
        </div>
        <h1
          style={{
            fontFamily: "var(--serif, 'Noto Serif JP', serif)",
            fontSize: 24,
            textAlign: "center",
            color: "var(--ink)",
            margin: 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 13, margin: "8px 0 24px" }}>
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

export const field: CSSProperties = {
  padding: "11px 13px",
  borderRadius: 10,
  border: "1px solid var(--line-strong)",
  background: "var(--surface)",
  fontSize: 14,
  color: "var(--ink)",
  width: "100%",
};

export const primaryBtn: CSSProperties = {
  padding: "12px 16px",
  borderRadius: 10,
  border: "none",
  background: "var(--primary)",
  color: "#fff",
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  marginTop: 4,
};

export const lineBtn: CSSProperties = {
  display: "block",
  textAlign: "center",
  padding: "12px 16px",
  borderRadius: 10,
  background: "#06C755",
  color: "#fff",
  fontSize: 14,
  fontWeight: 600,
  textDecoration: "none",
};
