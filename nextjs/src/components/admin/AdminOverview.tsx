"use client";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_CLIENTS, ADMIN_PIPELINE, ADMIN_CANDIDATES, ADMIN_MODERATION, ADMIN_INVOICES, ADMIN_ACTIVITY } from "@/lib/admin-data";

type AdminNav = "overview" | "clients" | "candidates" | "moderation" | "billing";

export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h1 style={{ margin: 0, fontSize: 23, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>{title}</h1>
      {sub && <p style={{ margin: "7px 0 0", fontSize: 13, color: "var(--muted)", letterSpacing: "0.08em", fontFamily: "var(--display)" }}>{sub}</p>}
    </div>
  );
}

export function AdminCard({ title, action, onAction, children }: { title: string; action?: string; onAction?: () => void; children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 22 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 15.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 11 }}>
          <span style={{ width: 22, height: 1, background: "var(--primary)" }} />{title}
        </h2>
        {action && <button onClick={onAction} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--primary-deep)", fontSize: 12, fontFamily: "var(--sans)", display: "inline-flex", alignItems: "center", gap: 5 }}>{action}<Icon name="arrow" size={12} color="var(--primary-deep)" /></button>}
      </div>
      {children}
    </div>
  );
}

function AdminKpi({ label, value, unit, delta, accent, onClick }: { label: string; value: string | number; unit?: string; delta?: string; accent?: boolean; onClick?: () => void }) {
  const up = delta?.startsWith("+");
  return (
    <div onClick={onClick} style={{ background: accent ? "var(--primary-soft)" : "var(--surface)", border: `1px solid ${accent ? "transparent" : "var(--line)"}`, borderRadius: "var(--card-radius)", padding: "18px 20px", cursor: onClick ? "pointer" : "default", transition: "transform .12s, box-shadow .15s" }}
      onMouseEnter={e => { if (onClick) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 32px -22px rgba(140,77,56,.4)"; } }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ fontSize: 11.5, color: accent ? "var(--primary-deep)" : "var(--muted)", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span style={{ fontSize: 28, fontWeight: 600, color: accent ? "var(--primary-deep)" : "var(--ink)", fontFamily: "var(--display)", lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ fontSize: 12.5, color: "var(--muted)" }}>{unit}</span>}
        {delta && <span style={{ marginLeft: "auto", fontSize: 11.5, fontWeight: 600, color: up ? "var(--note-teal)" : "#c2705a", letterSpacing: "0.04em" }}>{delta}</span>}
      </div>
    </div>
  );
}

function TodoRow({ icon, label, value, tone, onClick }: { icon: string; label: string; value: string; tone: string; onClick?: () => void }) {
  const c = { primary: "var(--primary)", warn: "#9c7a3f", risk: "#c2705a" }[tone] || "var(--muted)";
  return (
    <div onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 13px", borderRadius: 10, background: "var(--surface-2)", cursor: "pointer", transition: "background .12s" }}
      onMouseEnter={e => e.currentTarget.style.background = "color-mix(in oklab, var(--primary) 7%, var(--surface-2))"}
      onMouseLeave={e => e.currentTarget.style.background = "var(--surface-2)"}>
      <Icon name={icon} size={16} color={c} />
      <span style={{ flex: 1, fontSize: 13, color: "var(--ink-2)", letterSpacing: "0.03em" }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 600, color: c, whiteSpace: "nowrap" }}>{value}</span>
    </div>
  );
}

export function AdminOverview({ onNav }: { onNav: (nav: AdminNav) => void }) {
  const active = ADMIN_CLIENTS.filter(c => c.status === "契約中");
  const mrr = ADMIN_CLIENTS.reduce((s, c) => s + c.mrr, 0);
  const hires = ADMIN_CLIENTS.reduce((s, c) => s + c.hires, 0);
  const maxVal = Math.max(...ADMIN_PIPELINE.map(x => x.value));

  return (
    <div>
      <SectionHead title="今月の概要" sub="2026年6月" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 16 }}>
        <AdminKpi label="契約クライアント" value={active.length} unit="社" delta="+1" onClick={() => onNav("clients")} />
        <AdminKpi label="登録求職者" value={ADMIN_CANDIDATES.length} unit="名" delta="+3" onClick={() => onNav("candidates")} />
        <AdminKpi label="月次売上 (MRR)" value={`¥${mrr * 10}万`} delta="+8%" accent />
        <AdminKpi label="今月のマッチング成立" value={hires} unit="件" delta="+2" onClick={() => onNav("candidates")} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        <AdminCard title="新規獲得パイプライン" action="クライアント管理へ" onAction={() => onNav("clients")}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {ADMIN_PIPELINE.map((p, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
                  <span style={{ fontSize: 13.5, color: "var(--ink)", letterSpacing: "0.04em" }}>{p.stage}</span>
                  <span style={{ fontSize: 12.5, color: "var(--muted)" }}><b style={{ color: "var(--ink)", fontFamily: "var(--display)", fontSize: 15 }}>{p.count}</b> 社 · 見込 ¥{p.value * 10}万</span>
                </div>
                <div style={{ height: 8, background: "var(--surface-2)", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: `${p.value / maxVal * 100}%`, height: "100%", background: "var(--primary)", borderRadius: 999, opacity: 1 - i * 0.22 }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 12.5, color: "var(--muted)", letterSpacing: "0.04em" }}>パイプライン合計</span>
            <span style={{ fontSize: 18, fontFamily: "var(--display)", fontWeight: 600, color: "var(--primary-deep)" }}>¥{ADMIN_PIPELINE.reduce((s, p) => s + p.value, 0) * 10}万</span>
          </div>
        </AdminCard>

        <AdminCard title="要対応" action="求人審査へ" onAction={() => onNav("moderation")}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TodoRow icon="doc" label="求人審査の未対応" value={`${ADMIN_MODERATION.length} 件`} tone="primary" onClick={() => onNav("moderation")} />
            <TodoRow icon="user" label="本人確認待ちの求職者" value={`${ADMIN_CANDIDATES.filter(c => !c.verified).length} 名`} tone="warn" onClick={() => onNav("candidates")} />
            <TodoRow icon="yen" label="未回収の請求" value={`${ADMIN_INVOICES.filter(i => i.status === "未回収").length} 件`} tone="risk" onClick={() => onNav("billing")} />
            <TodoRow icon="bell" label="解約・フォロー要" value="1 社" tone="risk" onClick={() => onNav("clients")} />
          </div>
        </AdminCard>
      </div>

      <div style={{ marginTop: 16 }}>
        <AdminCard title="最近のアクティビティ">
          <div style={{ display: "flex", flexDirection: "column" }}>
            {ADMIN_ACTIVITY.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
                <span style={{ width: 34, height: 34, borderRadius: "50%", flexShrink: 0, background: `color-mix(in oklab, ${a.color} 13%, var(--surface))`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={a.icon} size={16} color={a.color} />
                </span>
                <span style={{ flex: 1, fontSize: 13.5, color: "var(--ink-2)", letterSpacing: "0.03em", lineHeight: 1.6 }}>{a.text}</span>
                <span style={{ fontSize: 11.5, color: "var(--muted)", whiteSpace: "nowrap" }}>{a.time}</span>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
