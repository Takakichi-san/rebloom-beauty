"use client";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "./AdminOverview";
import { DrawerBlock, InfoRow } from "./shared";
import { ADMIN_CANDIDATES, type AdminCandidate } from "@/lib/admin-data";

const CAND_STATUS: Record<string, string> = {
  "アクティブ": "var(--note-teal)",
  "選考中": "var(--primary)",
  "内定": "var(--primary-deep)",
  "本人確認待ち": "#9c7a3f",
  "休眠": "var(--muted)",
};

function CandidateDrawer({ c, onClose }: { c: AdminCandidate; onClose: () => void }) {
  const clinics = ["ルミエール美容クリニック 銀座院", "青山スキンケアクリニック", "新宿ビューティ皮膚科"];
  const stages = ["選考中", "書類選考", "面談済"];
  const colors = ["#9c5f6e", "#7a6e9c", "#5f8a9c"];

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(40,25,30,.34)", backdropFilter: "blur(2px)", zIndex: 50, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 440, maxWidth: "92vw", height: "100%", background: "var(--surface)", overflowY: "auto", boxShadow: "-20px 0 50px -20px rgba(40,20,30,.4)", animation: "slideIn .25s ease" }}>
        <div style={{ padding: "24px 28px", borderBottom: "1px solid var(--line)" }}>
          <button onClick={onClose} style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 13, padding: 0, marginBottom: 16, fontFamily: "var(--sans)" }}>✕ 閉じる</button>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <Avatar name={c.name} color={c.color} size={60} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.04em" }}>{c.name}</div>
              <div style={{ fontSize: 12.5, color: "var(--muted)", marginTop: 3 }}>{c.age}歳 · {c.area} · {c.role}</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 500, color: CAND_STATUS[c.status], letterSpacing: "0.06em" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: CAND_STATUS[c.status] }} />{c.status}</span>
            {c.inexperienced && <span style={{ fontSize: 11, color: "var(--primary-deep)", border: "1px solid color-mix(in oklab, var(--primary) 40%, transparent)", borderRadius: 999, padding: "2px 10px" }}>未経験歓迎枠</span>}
          </div>
        </div>
        <div style={{ padding: "24px 28px" }}>
          {!c.verified && (
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: "color-mix(in oklab, #9c7a3f 8%, var(--surface))", border: "1px solid color-mix(in oklab, #9c7a3f 25%, var(--line))", borderRadius: 11, padding: 16, marginBottom: 22 }}>
              <Icon name="bell" size={17} color="#9c7a3f" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)", marginBottom: 4 }}>本人確認が未完了です</div>
                <div style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.7 }}>提出書類を確認し、承認してください。</div>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  <Button size="sm" icon="check">承認する</Button>
                  <Button variant="ghost" size="sm">書類を見る</Button>
                </div>
              </div>
            </div>
          )}
          <DrawerBlock title="登録情報">
            <InfoRow label="登録日" value={c.registered} />
            <InfoRow label="登録経路" value={c.source} />
            <InfoRow label="本人確認" value={c.verified ? "確認済み" : "未確認"} />
            <InfoRow label="応募数" value={`${c.applications} 件`} />
          </DrawerBlock>
          <DrawerBlock title="応募履歴">
            {c.applications > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {clinics.slice(0, Math.min(c.applications, 3)).map((cl, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 11, border: "1px solid var(--line)", borderRadius: 9, padding: "11px 14px" }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: colors[i] }} />
                    <span style={{ fontSize: 12.5, color: "var(--ink)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{cl}</span>
                    <span style={{ fontSize: 11, color: "var(--muted)" }}>{stages[i]}</span>
                  </div>
                ))}
              </div>
            ) : <div style={{ fontSize: 13, color: "var(--muted)", padding: "8px 0" }}>応募履歴はありません</div>}
          </DrawerBlock>
        </div>
      </div>
    </div>
  );
}

export function AdminCandidates() {
  const [filter, setFilter] = useState("すべて");
  const [detail, setDetail] = useState<AdminCandidate | null>(null);
  const filters = ["すべて", "アクティブ", "選考中", "内定", "本人確認待ち", "休眠"];
  const items = ADMIN_CANDIDATES.filter(c => filter === "すべて" || c.status === filter);
  const cols = "minmax(200px,1.5fr) minmax(130px,1fr) 100px 70px minmax(110px,0.9fr) 100px 40px";

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }}>
        <SectionHead title="求職者管理" sub={`${ADMIN_CANDIDATES.length} 名`} />
        <Button variant="ghost" size="sm" icon="filter">絞り込み</Button>
      </div>
      <div style={{ display: "flex", gap: 7, marginBottom: 18, flexWrap: "wrap" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ border: `1px solid ${filter === f ? "transparent" : "var(--line-strong)"}`, cursor: "pointer", padding: "7px 16px", borderRadius: 999, fontSize: 12.5, fontWeight: 500, fontFamily: "var(--sans)", letterSpacing: "0.06em", background: filter === f ? "var(--primary)" : "transparent", color: filter === f ? "#fff" : "var(--ink-2)" }}>{f}</button>
        ))}
      </div>
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 14, padding: "13px 22px", borderBottom: "1px solid var(--line)", background: "var(--surface-2)" }}>
          {["求職者", "希望職種", "ステータス", "応募", "登録経路", "本人確認", ""].map((h, i) => (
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
                <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)", display: "flex", alignItems: "center", gap: 6 }}>
                  {c.name}
                  {c.inexperienced && <span style={{ fontSize: 9.5, color: "var(--primary-deep)", border: "1px solid color-mix(in oklab, var(--primary) 40%, transparent)", borderRadius: 999, padding: "1px 6px" }}>未経験</span>}
                </div>
                <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 2 }}>{c.age}歳 · {c.area}</div>
              </div>
            </div>
            <span style={{ fontSize: 12.5, color: "var(--ink-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.role}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 500, color: CAND_STATUS[c.status] }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: CAND_STATUS[c.status] }} />{c.status}</span>
            <span style={{ fontSize: 13, color: "var(--ink-2)", fontFamily: "var(--display)" }}>{c.applications}</span>
            <span style={{ fontSize: 12, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.source}</span>
            <span>{c.verified
              ? <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "var(--note-teal)" }}><Icon name="check" size={13} color="var(--note-teal)" stroke={2.4} />済</span>
              : <span style={{ fontSize: 11.5, color: "#9c7a3f", border: "1px solid color-mix(in oklab, #9c7a3f 35%, var(--line))", borderRadius: 999, padding: "2px 9px" }}>未確認</span>}</span>
            <span style={{ justifySelf: "end", color: "var(--muted)" }}><Icon name="arrow" size={15} /></span>
          </div>
        ))}
      </div>
      {detail && <CandidateDrawer c={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}
