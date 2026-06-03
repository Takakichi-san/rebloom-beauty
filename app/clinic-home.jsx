// ===== ReBloom — クリニック側：HOME（ダッシュボード） =====
const { useState: useStateHome } = React;

function ClinicHome({ postings, applicants, onGoto }) {
  const live = postings.filter(p => p.status === "公開中");
  const draft = postings.filter(p => p.status === "下書き");
  const newApps = applicants.filter(a => a.stage === "new");
  const interviews = applicants.filter(a => a.interview);
  const totalApps = applicants.length;
  const totalViews = live.reduce((s, p) => s + (p.views || 0), 0);

  return (
    <div>
      {/* ヘッダー */}
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 30 }}>
        <image-slot id="clinic-home-logo" style={{ width: 60, height: 60, display: "block", flexShrink: 0, border: "1.5px dashed color-mix(in oklab, var(--primary) 30%, var(--line))", borderRadius: "50%", background: "var(--surface-2)" }} shape="circle" placeholder="ロゴ"></image-slot>
        <div>
          <p style={{ margin: "0 0 4px", fontSize: 12, color: "var(--muted)", letterSpacing: "0.18em", fontFamily: "var(--display)" }}>CLINIC DASHBOARD</p>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em" }}>ルミエール美容クリニック 銀座院</h1>
        </div>
      </div>

      {/* KPI */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 16 }}>
        <KpiCard label="公開中の求人" value={live.length} unit="件" onClick={() => onGoto("postings")} />
        <KpiCard label="新規応募" value={newApps.length} unit="名" accent onClick={() => onGoto("applicants")} />
        <KpiCard label="応募者 合計" value={totalApps} unit="名" onClick={() => onGoto("applicants")} />
        <KpiCard label="求人 閲覧数" value={totalViews.toLocaleString()} unit="回" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        {/* 新着応募 */}
        <HomeCard title="新着の応募" action="応募者管理へ" onAction={() => onGoto("applicants")}>
          {newApps.length === 0 && <Empty>新しい応募はありません</Empty>}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {newApps.slice(0, 4).map((a, i) => (
              <div key={a.id} onClick={() => onGoto("applicants")} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 0", borderTop: i ? "1px solid var(--line)" : "none", cursor: "pointer" }}>
                <Avatar name={a.name} color={a.avatar} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", letterSpacing: "0.03em", display: "flex", alignItems: "center", gap: 7 }}>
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

        {/* 面接予定 */}
        <HomeCard title="面接の予定" action="すべて見る" onAction={() => onGoto("applicants")}>
          {interviews.length === 0 && <Empty>予定された面接はありません</Empty>}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {interviews.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 13, padding: "12px 14px", background: "var(--surface-2)", borderRadius: 10 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: 44, flexShrink: 0 }}>
                  <Icon name="cal" size={18} color="var(--primary)" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)" }}>{a.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{a.role}</div>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--primary-deep)", whiteSpace: "nowrap", fontFamily: "var(--sans)", letterSpacing: "0.03em" }}>{a.interview}</span>
              </div>
            ))}
          </div>
        </HomeCard>
      </div>

      {/* 公開中の求人 */}
      <div style={{ marginTop: 16 }}>
        <HomeCard title="掲載中の求人" action="求人管理へ" onAction={() => onGoto("postings")}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {live.map((p, i) => (
              <div key={p.id} onClick={() => onGoto("postings")} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderTop: i ? "1px solid var(--line)" : "none", cursor: "pointer" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.03em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>{p.role} · {p.employ}</div>
                </div>
                <HomeStat label="応募" value={p.applicants} />
                <HomeStat label="閲覧" value={(p.views || 0).toLocaleString()} />
                {draft.length >= 0 && <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "var(--note-teal)", whiteSpace: "nowrap" }}><span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--note-teal)" }} />公開中</span>}
              </div>
            ))}
            {draft.length > 0 && (
              <div onClick={() => onGoto("postings")} style={{ display: "flex", alignItems: "center", gap: 10, padding: "13px 0", borderTop: "1px solid var(--line)", cursor: "pointer", color: "var(--muted)", fontSize: 13 }}>
                <Icon name="doc" size={15} color="var(--muted)" />下書きが {draft.length} 件あります
              </div>
            )}
          </div>
        </HomeCard>
      </div>
    </div>
  );
}

function KpiCard({ label, value, unit, accent, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: accent ? "var(--primary-soft)" : "var(--surface)", border: `1px solid ${accent ? "transparent" : "var(--line)"}`,
      borderRadius: "var(--card-radius)", padding: "20px 22px", cursor: onClick ? "pointer" : "default", transition: "transform .12s, box-shadow .15s",
    }}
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

function HomeCard({ title, action, onAction, children }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}
        </h2>
        {action && <button onClick={onAction} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--primary-deep)", fontSize: 12.5, fontFamily: "var(--sans)", letterSpacing: "0.05em", display: "inline-flex", alignItems: "center", gap: 5 }}>{action}<Icon name="arrow" size={13} color="var(--primary-deep)" /></button>}
      </div>
      {children}
    </div>
  );
}
function HomeStat({ label, value }) {
  return (
    <div style={{ textAlign: "right", flexShrink: 0 }}>
      <div style={{ fontSize: 10.5, color: "var(--muted)", letterSpacing: "0.06em" }}>{label}</div>
      <div style={{ fontSize: 15, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 500 }}>{value}</div>
    </div>
  );
}
function Empty({ children }) {
  return <div style={{ textAlign: "center", padding: "28px 0", color: "var(--muted)", fontSize: 13, letterSpacing: "0.04em" }}>{children}</div>;
}

Object.assign(window, { ClinicHome });
