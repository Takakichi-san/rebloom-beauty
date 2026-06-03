"use client";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { useAppStore } from "@/store/useAppStore";

function KpiCard({ label, value, unit, accent, onClick }: { label: string; value: string | number; unit: string; accent?: boolean; onClick?: () => void }) {
  return (
    <div onClick={onClick} style={{ background: accent ? "var(--primary-soft)" : "var(--surface)", border: `1px solid ${accent ? "transparent" : "var(--line)"}`, borderRadius: "var(--card-radius)", padding: "20px 22px", cursor: onClick ? "pointer" : "default", transition: "transform .12s, box-shadow .15s" }}
      onMouseEnter={e => { if (onClick) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 32px -22px rgba(140,77,56,.4)"; } }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ fontSize: 12, color: accent ? "var(--primary-deep)" : "var(--muted)", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
        <span style={{ fontSize: 32, fontWeight: 500, color: accent ? "var(--primary-deep)" : "var(--ink)", fontFamily: "var(--display)", lineHeight: 1 }}>{value}</span>
        <span style={{ fontSize: 12.5, color: "var(--muted)" }}>{unit}</span>
      </div>
    </div>
  );
}

function HomeCard({ title, action, onAction, children }: { title: string; action?: string; onAction?: () => void; children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}
        </h2>
        {action && <button onClick={onAction} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--primary-deep)", fontSize: 12.5, fontFamily: "var(--sans)", display: "inline-flex", alignItems: "center", gap: 5 }}>{action}<Icon name="arrow" size={13} color="var(--primary-deep)" /></button>}
      </div>
      {children}
    </div>
  );
}

export function ClinicHome() {
  const { postings, applicants, setTab } = useAppStore();
  const live = postings.filter(p => p.status === "公開中");
  const draft = postings.filter(p => p.status === "下書き");
  const newApps = applicants.filter(a => a.stage === "new");
  const interviews = applicants.filter(a => a.interview);
  const totalViews = live.reduce((s, p) => s + (p.views || 0), 0);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 30 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="badge" size={28} color="var(--primary-deep)" />
        </div>
        <div>
          <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--muted)", letterSpacing: "0.18em", fontFamily: "var(--display)" }}>CLINIC DASHBOARD</p>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em" }}>ルミエール美容クリニック 銀座院</h1>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 16 }}>
        <KpiCard label="公開中の求人" value={live.length} unit="件" onClick={() => setTab("postings")} />
        <KpiCard label="新規応募" value={newApps.length} unit="名" accent onClick={() => setTab("applicants")} />
        <KpiCard label="応募者 合計" value={applicants.length} unit="名" onClick={() => setTab("applicants")} />
        <KpiCard label="求人 閲覧数" value={totalViews.toLocaleString()} unit="回" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <HomeCard title="新着の応募" action="応募者管理へ" onAction={() => setTab("applicants")}>
          {newApps.length === 0 && <div style={{ textAlign: "center", padding: "28px 0", color: "var(--muted)", fontSize: 13 }}>新しい応募はありません</div>}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {newApps.slice(0, 4).map((a, i) => (
              <div key={a.id} onClick={() => setTab("applicants")} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 0", borderTop: i ? "1px solid var(--line)" : "none", cursor: "pointer" }}>
                <Avatar name={a.name} color={a.avatar} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", display: "flex", alignItems: "center", gap: 7 }}>
                    {a.name}
                    {a.inexperienced && <span style={{ fontSize: 10, color: "var(--primary-deep)", border: "1px solid color-mix(in oklab, var(--primary) 40%, transparent)", borderRadius: 999, padding: "1px 7px" }}>未経験</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.role}志望 · {a.headline}</div>
                </div>
                <span style={{ fontSize: 11.5, color: "var(--muted)", whiteSpace: "nowrap" }}>{a.applied}</span>
              </div>
            ))}
          </div>
        </HomeCard>

        <HomeCard title="面接の予定" action="すべて見る" onAction={() => setTab("applicants")}>
          {interviews.length === 0 && <div style={{ textAlign: "center", padding: "28px 0", color: "var(--muted)", fontSize: 13 }}>予定された面接はありません</div>}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {interviews.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 13, padding: "12px 14px", background: "var(--surface-2)", borderRadius: 10 }}>
                <Icon name="cal" size={18} color="var(--primary)" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)" }}>{a.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{a.role}</div>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--primary-deep)", whiteSpace: "nowrap", fontFamily: "var(--sans)" }}>{a.interview}</span>
              </div>
            ))}
          </div>
        </HomeCard>
      </div>

      <div style={{ marginTop: 16 }}>
        <HomeCard title="掲載中の求人" action="求人管理へ" onAction={() => setTab("postings")}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {live.map((p, i) => (
              <div key={p.id} onClick={() => setTab("postings")} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none", cursor: "pointer" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>{p.role} · {p.employ}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 10.5, color: "var(--muted)" }}>応募</div>
                  <div style={{ fontSize: 15, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 500 }}>{p.applicants}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 10.5, color: "var(--muted)" }}>閲覧</div>
                  <div style={{ fontSize: 15, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 500 }}>{(p.views || 0).toLocaleString()}</div>
                </div>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "var(--note-teal)", whiteSpace: "nowrap" }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--note-teal)" }} />公開中</span>
              </div>
            ))}
            {draft.length > 0 && (
              <div onClick={() => setTab("postings")} style={{ display: "flex", alignItems: "center", gap: 10, padding: "13px 0", borderTop: "1px solid var(--line)", cursor: "pointer", color: "var(--muted)", fontSize: 13 }}>
                <Icon name="doc" size={15} color="var(--muted)" />下書きが {draft.length} 件あります
              </div>
            )}
          </div>
        </HomeCard>
      </div>
    </div>
  );
}
