"use client";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHead, AdminCard } from "./AdminOverview";
import { ADMIN_CLIENTS, type AdminClient } from "@/lib/admin-data";

const STATUS_TONE: Record<string, { c: string; bg: string }> = {
  "契約中":   { c: "var(--note-teal)", bg: "color-mix(in oklab, var(--note-teal) 12%, transparent)" },
  "トライアル": { c: "#9c7a3f", bg: "color-mix(in oklab, #9c7a3f 12%, transparent)" },
  "停止":     { c: "#b5651d", bg: "transparent" },
};
const PLAN_TONE: Record<string, string> = {
  "プレミアム": "var(--primary-deep)",
  "スタンダード": "var(--ink-2)",
  "ライト": "var(--muted)",
};
const HEALTH = { good: { c: "var(--note-teal)", label: "良好" }, watch: { c: "#9c7a3f", label: "注視" }, risk: { c: "#c2705a", label: "リスク" } };

function StatusPill({ status }: { status: string }) {
  const t = STATUS_TONE[status] || STATUS_TONE["停止"];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 500, letterSpacing: "0.06em", color: t.c, background: t.bg, border: status === "停止" ? "1px solid color-mix(in oklab, #b5651d 35%, var(--line))" : "1px solid transparent", borderRadius: 999, padding: "3px 11px" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.c }} />{status}
    </span>
  );
}

function DrawerStat({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ background: "var(--surface-2)", borderRadius: 11, padding: "14px 16px", textAlign: "center" }}>
      <div style={{ fontSize: 22, fontFamily: "var(--display)", fontWeight: 600, color: "var(--ink)" }}>{value}</div>
      <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3, letterSpacing: "0.06em" }}>{label}</div>
    </div>
  );
}

function DrawerBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ margin: "0 0 12px", fontSize: 12.5, fontWeight: 600, color: "var(--muted)", letterSpacing: "0.1em" }}>{title}</h3>
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: 14, padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
      <span style={{ fontSize: 12.5, color: "var(--muted)", letterSpacing: "0.06em" }}>{label}</span>
      <span style={{ fontSize: 13.5, color: "var(--ink)", letterSpacing: "0.03em" }}>{value}</span>
    </div>
  );
}

function ClientDrawer({ c, onClose }: { c: AdminClient; onClose: () => void }) {
  const h = HEALTH[c.health];
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(40,25,30,.34)", backdropFilter: "blur(2px)", zIndex: 50, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 480, maxWidth: "92vw", height: "100%", background: "var(--surface)", overflowY: "auto", boxShadow: "-20px 0 50px -20px rgba(40,20,30,.4)", animation: "slideIn .25s ease" }}>
        <div style={{ padding: "24px 28px", borderBottom: "1px solid var(--line)", position: "sticky", top: 0, background: "var(--surface)", zIndex: 1 }}>
          <button onClick={onClose} style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 13, padding: 0, marginBottom: 16, fontFamily: "var(--sans)" }}>✕ 閉じる</button>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <Avatar name={c.name} color={c.color} size={60} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 19, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.04em", lineHeight: 1.5 }}>{c.name}</div>
              <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 4, display: "flex", alignItems: "center", gap: 5 }}><Icon name="pin" size={13} />{c.area}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <StatusPill status={c.status} />
            <span style={{ fontSize: 11.5, fontWeight: 500, color: PLAN_TONE[c.plan], border: "1px solid var(--line-strong)", borderRadius: 999, padding: "3px 11px", letterSpacing: "0.06em" }}>{c.plan}プラン</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 500, color: h.c, letterSpacing: "0.06em" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: h.c }} />健全度：{h.label}</span>
          </div>
        </div>
        <div style={{ padding: "24px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 24 }}>
            <DrawerStat label="掲載求人" value={c.jobs} />
            <DrawerStat label="応募数" value={c.applicants} />
            <DrawerStat label="採用決定" value={c.hires} />
          </div>
          <DrawerBlock title="契約情報">
            <InfoRow label="プラン" value={`${c.plan}（¥${c.mrr || 0}万 / 月）`} />
            <InfoRow label="契約期間" value={`${c.joined} 〜 ${c.contractEnd}`} />
            <InfoRow label="担当CS" value={c.cs} />
            <InfoRow label="最終ログイン" value={c.lastActive} />
          </DrawerBlock>
          <DrawerBlock title="掲載中の求人">
            {c.jobs > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {Array.from({ length: Math.min(c.jobs, 3) }).map((_, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid var(--line)", borderRadius: 9, padding: "11px 14px" }}>
                    <Icon name="badge" size={16} color={c.color} />
                    <span style={{ fontSize: 13, color: "var(--ink)", flex: 1 }}>{["美容カウンセラー", "美容看護師", "受付スタッフ"][i]}</span>
                    <span style={{ fontSize: 11.5, color: "var(--note-teal)" }}>公開中</span>
                  </div>
                ))}
              </div>
            ) : <div style={{ fontSize: 13, color: "var(--muted)", padding: "8px 0" }}>掲載中の求人はありません</div>}
          </DrawerBlock>
        </div>
        <div style={{ position: "sticky", bottom: 0, background: "var(--surface)", borderTop: "1px solid var(--line)", padding: 18, display: "flex", gap: 10 }}>
          <Button variant="ghost" size="md" icon="chat">連絡する</Button>
          <Button variant="soft" size="md" icon="doc">契約を見る</Button>
          <Button size="md" icon="user" full>管理画面を代理表示</Button>
        </div>
      </div>
    </div>
  );
}

export function AdminClients() {
  const [filter, setFilter] = useState("すべて");
  const [detail, setDetail] = useState<AdminClient | null>(null);
  const filters = ["すべて", "契約中", "トライアル", "停止"];
  const items = ADMIN_CLIENTS.filter(c => filter === "すべて" || c.status === filter);
  const cols = "minmax(220px,1.6fr) 110px 110px 90px minmax(110px,0.9fr) 96px 40px";

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }}>
        <SectionHead title="クライアント管理" sub={`${ADMIN_CLIENTS.length} 社`} />
        <div style={{ display: "flex", gap: 10 }}>
          <Button variant="ghost" size="sm" icon="filter">絞り込み</Button>
          <Button size="sm" icon="plus">クライアントを追加</Button>
        </div>
      </div>
      <div style={{ display: "flex", gap: 7, marginBottom: 18 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ border: `1px solid ${filter === f ? "transparent" : "var(--line-strong)"}`, cursor: "pointer", padding: "7px 16px", borderRadius: 999, fontSize: 12.5, fontWeight: 500, fontFamily: "var(--sans)", letterSpacing: "0.06em", background: filter === f ? "var(--primary)" : "transparent", color: filter === f ? "#fff" : "var(--ink-2)" }}>
            {f}{f !== "すべて" && <span style={{ marginLeft: 6, opacity: 0.7 }}>{ADMIN_CLIENTS.filter(c => c.status === f).length}</span>}
          </button>
        ))}
      </div>
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 14, padding: "13px 22px", borderBottom: "1px solid var(--line)", background: "var(--surface-2)" }}>
          {["クライアント", "プラン", "ステータス", "求人/応募", "担当CS", "月額", ""].map((h, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em" }}>{h}</span>
          ))}
        </div>
        {items.map((c, i) => (
          <div key={c.id} onClick={() => setDetail(c)} style={{ display: "grid", gridTemplateColumns: cols, gap: 14, padding: "15px 22px", alignItems: "center", cursor: "pointer", borderBottom: i < items.length - 1 ? "1px solid var(--line)" : "none", transition: "background .12s" }}
            onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
              <Avatar name={c.name} color={c.color} size={36} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>{c.area} · {c.joined}〜</div>
              </div>
            </div>
            <span style={{ fontSize: 12.5, color: PLAN_TONE[c.plan], fontWeight: c.plan === "プレミアム" ? 600 : 400 }}>{c.plan}</span>
            <div><StatusPill status={c.status} /></div>
            <span style={{ fontSize: 13, color: "var(--ink-2)", fontFamily: "var(--display)" }}>{c.jobs}<span style={{ color: "var(--muted)", fontSize: 11 }}> / </span>{c.applicants}</span>
            <span style={{ fontSize: 12.5, color: "var(--ink-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.cs}</span>
            <span style={{ fontSize: 13, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 500 }}>{c.mrr ? `¥${c.mrr}万` : "—"}</span>
            <span style={{ justifySelf: "end", color: "var(--muted)" }}><Icon name="arrow" size={15} /></span>
          </div>
        ))}
      </div>
      {detail && <ClientDrawer c={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}
