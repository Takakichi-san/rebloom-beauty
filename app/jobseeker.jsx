// ===== BIEN — 求職者画面（求人検索・詳細） =====
const { useState: useStateJS } = React;

function JobCard({ job, onOpen, saved, onSave }) {
  const c = CLINICS[job.clinic];
  return (
    <div onClick={() => onOpen(job)} style={{
      background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)",
      padding: 24, cursor: "pointer", transition: "box-shadow .18s, transform .12s, border-color .18s",
      position: "relative",
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 18px 44px -28px rgba(140,77,56,.4)"; e.currentTarget.style.borderColor = "color-mix(in oklab, var(--primary) 40%, var(--line))"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.transform = "none"; }}>
      <div style={{ display: "flex", gap: 16 }}>
        <Placeholder label="clinic photo" h={92} radius={12} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {job.isNew && <Tag tone="new">新着</Tag>}
              {job.featured && <Tag tone="accent"><Icon name="sparkle" size={12} />注目</Tag>}
              {job.inexperienced && <Tag tone="new">未経験歓迎</Tag>}
              <Tag>{job.employ}</Tag>
            </div>
            <button onClick={e => { e.stopPropagation(); onSave(job.id); }} style={{
              border: "none", background: "transparent", cursor: "pointer", padding: 2, color: saved ? "var(--primary)" : "var(--muted)", flexShrink: 0,
            }}>
              <Icon name="bookmark" size={20} color={saved ? "var(--primary)" : "var(--muted)"} stroke={saved ? 0 : 1.6} />
            </button>
          </div>
          <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 500, color: "var(--ink)", lineHeight: 1.6, fontFamily: "var(--serif)", letterSpacing: "0.04em" }}>{job.title}</h3>
          <div style={{ fontSize: 13.5, color: "var(--muted)", display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.color }} />{c.name}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--line)", fontSize: 13, color: "var(--ink-2)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}><Icon name="yen" size={16} color="var(--primary)" />{job.salary}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}><Icon name="pin" size={16} color="var(--primary)" />{c.area}・{c.line}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto", color: "var(--muted)", fontSize: 12, whiteSpace: "nowrap" }}>
          <Icon name="heart" size={14} />{job.popular}人が興味あり · {job.posted}
        </span>
      </div>
    </div>
  );
}

const ROLE_FILTERS = ["すべて", "カウンセラー", "看護師", "受付", "エステ"];

function SearchScreen({ jobs: source, onOpen, saved, onSave, onApply }) {
  const [role, setRole] = useStateJS("すべて");
  const [inexpOnly, setInexp] = useStateJS(false);
  const [q, setQ] = useStateJS("");
  const base = source || JOBS;
  let jobs = base.filter(j =>
    (role === "すべて" || j.role === role) &&
    (!inexpOnly || j.inexperienced) &&
    (q === "" || (j.title + CLINICS[j.clinic].name).includes(q))
  );

  return (
    <div>
      {/* ヒーロー検索 */}
      <div style={{ padding: "60px 4px 52px", marginBottom: 36, position: "relative", borderBottom: "1px solid var(--line)" }}>
        <p style={{ margin: "0 0 18px", fontFamily: "var(--display)", fontSize: 15, fontWeight: 500, fontStyle: "italic", color: "var(--primary)", letterSpacing: "0.32em" }}>Bloom your beauty career</p>
        <h1 style={{ margin: "0 0 22px", fontSize: 38, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", lineHeight: 1.7, letterSpacing: "0.1em", maxWidth: 620 }}>
          美容のしごとで、<br />あなたの魅力を、<span style={{ color: "var(--primary)", fontWeight: 500 }}>もう一度。</span>
        </h1>
        <p style={{ margin: "0 0 34px", fontSize: 14.5, color: "var(--ink-2)", lineHeight: 2.1, letterSpacing: "0.06em", maxWidth: 540 }}>
          カウンセラー・看護師・受付・エステ。<br />美容業界専門のマッチングで、あなたらしく咲ける場所と出会う。
        </p>
        <div style={{ display: "flex", gap: 10, maxWidth: 640, position: "relative", zIndex: 1 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 6, padding: "6px 6px 6px 20px" }}>
            <Icon name="search" size={19} color="var(--muted)" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="職種・クリニック名・エリアで検索" style={{
              border: "none", outline: "none", flex: 1, fontSize: 15, fontFamily: "var(--sans)", color: "var(--ink)", background: "transparent", letterSpacing: "0.06em",
            }} />
            <Button size="md">検索</Button>
          </div>
        </div>
      </div>

      {/* フィルター */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 8, background: "var(--surface)", padding: 5, borderRadius: 999, border: "1px solid var(--line)" }}>
          {ROLE_FILTERS.map(r => (
            <button key={r} onClick={() => setRole(r)} style={{
              border: "none", cursor: "pointer", padding: "8px 18px", borderRadius: 999, fontSize: 13, fontWeight: 500, fontFamily: "var(--sans)", whiteSpace: "nowrap", letterSpacing: "0.08em",
              background: role === r ? "var(--primary)" : "transparent", color: role === r ? "#fff" : "var(--ink-2)", transition: "background .15s",
            }}>{r}</button>
          ))}
        </div>
        <button onClick={() => setInexp(!inexpOnly)} style={{
          display: "flex", alignItems: "center", gap: 7, cursor: "pointer", padding: "9px 16px", borderRadius: 999, fontSize: 13.5, fontWeight: 600, fontFamily: "var(--sans)",
          background: inexpOnly ? "var(--primary-soft)" : "var(--surface)", color: inexpOnly ? "var(--primary-deep)" : "var(--ink-2)",
          border: `1px solid ${inexpOnly ? "transparent" : "var(--line)"}`,
        }}>
          <span style={{ width: 16, height: 16, borderRadius: 5, border: `1.5px solid ${inexpOnly ? "var(--primary)" : "var(--muted)"}`, background: inexpOnly ? "var(--primary)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inexpOnly && <Icon name="check" size={11} color="#fff" stroke={2.5} />}
          </span>
          未経験歓迎のみ
        </button>
        <span style={{ marginLeft: "auto", fontSize: 13.5, color: "var(--muted)", whiteSpace: "nowrap" }}><b style={{ color: "var(--ink)" }}>{jobs.length}</b> 件の求人</span>
      </div>

      {/* リスト */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {jobs.map(j => <JobCard key={j.id} job={j} onOpen={onOpen} saved={saved.includes(j.id)} onSave={onSave} />)}
        {jobs.length === 0 && <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>条件に合う求人が見つかりませんでした。</div>}
      </div>
    </div>
  );
}

function JobDetail({ job, onBack, onApply, applied, saved, onSave }) {
  const c = CLINICS[job.clinic];
  const isApplied = applied.includes(job.id);
  return (
    <div style={{ maxWidth: 820, margin: "0 auto" }}>
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 14, marginBottom: 16, fontFamily: "var(--sans)", padding: 0 }}>
        <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Icon name="arrow" size={16} /></span>求人一覧へ戻る
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        {job.featured && <Tag tone="accent"><Icon name="sparkle" size={12} />注目の求人</Tag>}
        {job.inexperienced && <Tag tone="new">未経験歓迎</Tag>}
        {job.tags.map(t => <Tag key={t}>{t}</Tag>)}
      </div>
      <h1 style={{ margin: "0 0 16px", fontSize: 28, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", lineHeight: 1.6, letterSpacing: "0.08em" }}>{job.title}</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Avatar name={c.name} color={c.color} size={40} />
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>{c.name}</div>
          <div style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}><Icon name="pin" size={13} />{c.area}・{c.line}</div>
        </div>
      </div>

      <Placeholder label="clinic interior / team photo" h={260} radius={18} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, margin: "20px 0 8px" }}>
        {[["yen", "給与", job.salary], ["clock", "勤務時間", job.hours], ["cal", "休日", job.holiday]].map(([ic, l, v]) => (
          <div key={l} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--primary)", fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}><Icon name={ic} size={15} />{l}</div>
            <div style={{ fontSize: 14, color: "var(--ink)", lineHeight: 1.5, fontWeight: 500 }}>{v}</div>
          </div>
        ))}
      </div>

      <Section title="この求人について">
        <p style={{ margin: 0, lineHeight: 1.9, color: "var(--ink-2)", fontSize: 15 }}>{job.summary}</p>
      </Section>

      <Section title="3つのポイント">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {job.points.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary-deep)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, flexShrink: 0, fontFamily: "var(--serif)" }}>{i + 1}</span>
              <span style={{ lineHeight: 1.7, color: "var(--ink-2)", fontSize: 15, paddingTop: 3 }}>{p}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="仕事内容">
        <p style={{ margin: 0, lineHeight: 1.9, color: "var(--ink-2)", fontSize: 15 }}>{job.detail}</p>
      </Section>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Section title="応募資格"><p style={{ margin: 0, lineHeight: 1.8, color: "var(--ink-2)", fontSize: 14.5 }}>{job.require}</p></Section>
        <Section title="歓迎する人物像"><p style={{ margin: 0, lineHeight: 1.8, color: "var(--ink-2)", fontSize: 14.5 }}>{job.welcome}</p></Section>
      </div>

      <Section title="待遇・福利厚生">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {job.benefit.map(b => <span key={b} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999, padding: "7px 15px", fontSize: 13.5, color: "var(--ink-2)" }}>{b}</span>)}
        </div>
      </Section>

      <div style={{ height: 90 }} />

      {/* 固定の応募バー */}
      <div style={{ position: "sticky", bottom: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 18, padding: 16, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 18px 44px -24px rgba(60,30,40,.5)" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>{c.name}</div>
          <div style={{ fontSize: 15.5, fontWeight: 600, color: "var(--ink)" }}>{job.salary}</div>
        </div>
        <Button variant="ghost" icon="bookmark" onClick={() => onSave(job.id)}>{saved.includes(job.id) ? "保存済み" : "保存"}</Button>
        {isApplied
          ? <Button variant="soft" icon="check">応募済み</Button>
          : <Button size="lg" icon="send" onClick={() => onApply(job)}>この求人に応募する</Button>}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginTop: 26 }}>
      <h2 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}
      </h2>
      {children}
    </div>
  );
}

Object.assign(window, { SearchScreen, JobDetail });
