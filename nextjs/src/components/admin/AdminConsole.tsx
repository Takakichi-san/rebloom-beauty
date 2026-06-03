"use client";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { AdminOverview } from "./AdminOverview";
import { AdminClients } from "./AdminClients";
import { AdminCandidates } from "./AdminCandidates";
import { AdminModeration } from "./AdminModeration";
import { AdminBilling } from "./AdminBilling";
import { useAppStore } from "@/store/useAppStore";
import { ADMIN_MODERATION } from "@/lib/admin-data";

type AdminNav = "overview" | "clients" | "candidates" | "moderation" | "billing";

const NAV: [AdminNav, string, string, string][] = [
  ["overview",   "Overview",   "概要",       "sparkle"],
  ["clients",    "Clients",    "クライアント", "badge"],
  ["candidates", "Candidates", "求職者",      "user"],
  ["moderation", "Review",     "求人審査",    "doc"],
  ["billing",    "Billing",    "売上・請求",  "yen"],
];

export function AdminConsole() {
  const [nav, setNav] = useState<AdminNav>("overview");
  const { switchRole } = useAppStore();

  const body = {
    clients:    <AdminClients />,
    candidates: <AdminCandidates />,
    moderation: <AdminModeration />,
    billing:    <AdminBilling />,
    overview:   <AdminOverview onNav={setNav} />,
  }[nav];

  const current = NAV.find(n => n[0] === nav)!;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "248px 1fr", minHeight: "100vh", background: "var(--bg)" }}>
      {/* サイドバー */}
      <aside style={{ borderRight: "1px solid var(--line)", background: "var(--surface)", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" }}>
        <div style={{ padding: "24px 24px 18px", borderBottom: "1px solid var(--line)" }}>
          <Logo size={24} />
          <div style={{ marginTop: 10, fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.26em", fontFamily: "var(--display)", fontWeight: 500 }}>OPERATOR CONSOLE</div>
        </div>
        <nav style={{ flex: 1, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 3 }}>
          {NAV.map(([id, en, jp, ic]) => {
            const on = nav === id;
            return (
              <button key={id} onClick={() => setNav(id)} style={{ display: "flex", alignItems: "center", gap: 13, border: "none", cursor: "pointer", textAlign: "left", background: on ? "var(--primary-soft)" : "transparent", borderRadius: 9, padding: "11px 14px", fontFamily: "var(--sans)", color: on ? "var(--primary-deep)" : "var(--ink-2)", transition: "background .14s" }}
                onMouseEnter={e => { if (!on) e.currentTarget.style.background = "var(--surface-2)"; }}
                onMouseLeave={e => { if (!on) e.currentTarget.style.background = "transparent"; }}>
                <Icon name={ic} size={18} color={on ? "var(--primary)" : "var(--muted)"} />
                <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}>
                  <span style={{ fontFamily: "var(--display)", fontSize: 14, fontWeight: 600, letterSpacing: "0.1em" }}>{en}</span>
                  <span style={{ fontSize: 10.5, color: on ? "var(--primary-deep)" : "var(--muted)", letterSpacing: "0.06em", marginTop: 1 }}>{jp}</span>
                </span>
                {id === "moderation" && (
                  <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 600, color: "#fff", background: "var(--primary)", borderRadius: 999, padding: "1px 7px", fontFamily: "var(--sans)" }}>{ADMIN_MODERATION.length}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div style={{ padding: 14, borderTop: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "8px 10px", marginBottom: 8 }}>
            <Avatar name="運営 太郎" color="#5f7a8a" size={34} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>運営 太郎</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>カスタマーサクセス</div>
            </div>
          </div>
          <button onClick={() => switchRole("seeker")} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 7, border: "1px solid var(--line-strong)", background: "transparent", cursor: "pointer", borderRadius: 8, padding: "9px 0", fontSize: 12, color: "var(--ink-2)", fontFamily: "var(--sans)", letterSpacing: "0.05em" }}>
            <Icon name="arrow" size={13} color="var(--muted)" />デモ：他の画面を見る
          </button>
        </div>
      </aside>

      {/* メイン */}
      <div style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
        <header style={{ height: 64, borderBottom: "1px solid var(--line)", background: "color-mix(in oklab, var(--surface) 88%, transparent)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", gap: 18, padding: "0 32px", position: "sticky", top: 0, zIndex: 20 }}>
          <div style={{ fontFamily: "var(--display)", fontSize: 18, fontWeight: 600, letterSpacing: "0.1em", color: "var(--ink)" }}>{current[1]}</div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: 999, padding: "8px 16px", width: 240 }}>
              <Icon name="search" size={16} color="var(--muted)" />
              <input placeholder="クリニック・求職者を検索" style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, fontFamily: "var(--sans)", color: "var(--ink)", width: "100%", letterSpacing: "0.04em" }} />
            </div>
            <button style={{ border: "none", background: "transparent", cursor: "pointer", position: "relative", color: "var(--ink-2)", padding: 4 }}>
              <Icon name="bell" size={20} />
              <span style={{ position: "absolute", top: 2, right: 2, width: 7, height: 7, borderRadius: "50%", background: "var(--primary)" }} />
            </button>
          </div>
        </header>
        <main style={{ flex: 1, padding: "30px 32px 60px", maxWidth: 1180, width: "100%" }}>{body}</main>
      </div>
    </div>
  );
}
