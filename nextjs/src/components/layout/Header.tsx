"use client";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { useAppStore } from "@/store/useAppStore";
import type { Tab } from "@/lib/types";

const SEEKER_TABS: [Tab, string][] = [["search", "Jobs"], ["messages", "Message"], ["profile", "Mypage"]];
const CLINIC_TABS: [Tab, string][] = [["home", "Home"], ["postings", "Jobs"], ["applicants", "Candidates"], ["messages", "Message"], ["company", "Company"]];

export function Header() {
  const { role, tab, setTab, setSelectedJob, switchRole } = useAppStore();
  const tabs = role === "seeker" ? SEEKER_TABS : CLINIC_TABS;

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 40,
      background: "color-mix(in oklab, var(--surface) 88%, transparent)",
      backdropFilter: "blur(12px)", borderBottom: "1px solid var(--line)",
    }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 28px", height: 66, display: "flex", alignItems: "center", gap: 30 }}>
        <Logo />
        <nav style={{ display: "flex", gap: 22, marginLeft: 18 }}>
          {tabs.map(([id, label]) => {
            const active = tab === id;
            return (
              <button key={id} onClick={() => { setTab(id); setSelectedJob(null); }} style={{
                border: "none", background: "transparent", cursor: "pointer",
                padding: "6px 2px", fontFamily: "var(--display)",
                fontSize: 17, fontWeight: 500,
                color: active ? "var(--primary)" : "var(--ink-2)",
                display: "flex", alignItems: "center", gap: 7,
                letterSpacing: "0.18em", whiteSpace: "nowrap",
                borderBottom: active ? "1px solid var(--primary)" : "1px solid transparent",
              }}>
                {label}
                {id === "messages" && role === "seeker" && (
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--primary)" }} />
                )}
              </button>
            );
          })}
        </nav>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2 }}>
            {(["seeker", "clinic", "admin"] as const).map((r) => (
              <button key={r} onClick={() => switchRole(r)} style={{
                border: "none", cursor: "pointer", padding: "7px 15px", borderRadius: 999,
                fontSize: 13, fontWeight: 600, fontFamily: "var(--sans)", whiteSpace: "nowrap",
                background: role === r ? "var(--surface)" : "transparent",
                color: role === r ? "var(--ink)" : "var(--muted)",
                boxShadow: role === r ? "0 1px 4px rgba(40,20,30,.12)" : "none",
              }}>{r === "seeker" ? "求職者" : r === "clinic" ? "クリニック" : "運営"}</button>
            ))}
          </div>
          <button style={{ border: "none", background: "transparent", cursor: "pointer", position: "relative", color: "var(--ink-2)", padding: 4 }}>
            <Icon name="bell" size={20} />
            <span style={{ position: "absolute", top: 2, right: 2, width: 7, height: 7, borderRadius: "50%", background: "var(--primary)" }} />
          </button>
          <Avatar name={role === "seeker" ? "佐藤 美咲" : "ル"} color="#9c5f6e" size={34} />
        </div>
      </div>
      {role === "clinic" && (
        <div style={{ background: "color-mix(in oklab, var(--primary) 8%, var(--bg))", borderBottom: "1px solid var(--line)" }}>
          <div style={{ maxWidth: 1140, margin: "0 auto", padding: "8px 28px", fontSize: 12.5, color: "var(--primary-deep)", display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="badge" size={14} />ルミエール美容クリニック 銀座院 として表示中（採用管理画面）
          </div>
        </div>
      )}
    </header>
  );
}
