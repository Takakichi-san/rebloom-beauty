// ===== ReBloom — クリニック側：Company（基本情報） =====
const { useState: useStateCo } = React;

const COMPANY_SEED = {
  name: "ルミエール美容クリニック 銀座院",
  kana: "ルミエールびようクリニック ぎんざいん",
  corp: "医療法人社団 ルミエール会",
  director: "理事長 / 院長　日高 怜子",
  established: "2016年4月",
  staff: "32名（うち看護師12名）",
  departments: ["美容皮膚科", "美容外科", "形成外科"],
  zip: "104-0061",
  address: "東京都中央区銀座6-10-1 ルミエールビル5F",
  access: "東京メトロ各線 銀座駅 A2出口より徒歩3分 / JR有楽町駅より徒歩5分",
  hours: "10:00〜19:00",
  closed: "不定休（年末年始を除く）",
  tel: "03-1234-5678",
  url: "https://lumiere-clinic.example.jp",
  about: "「自分史上、いちばん美しい毎日へ。」をコンセプトに、肌の悩みからエイジングケアまで一人ひとりに寄り添う美容医療を提供しています。スタッフの約7割が美容業界未経験からのスタート。充実した研修制度で、長く活躍できる環境を整えています。",
  appeal: [
    { title: "未経験からの育成に注力", desc: "入社後3ヶ月の研修プログラムと、先輩によるマンツーマン指導で安心のスタート。" },
    { title: "働きやすい環境づくり", desc: "産休育休の取得実績多数、時短勤務も相談可能。長く働けるクリニックです。" },
    { title: "美容を、もっと身近に", desc: "スタッフ施術割引や勉強会を通じて、自分自身も美しくなれる職場です。" },
  ],
};

function CompanyScreen() {
  const [edit, setEdit] = useStateCo(false);
  const [c, setC] = useStateCo(COMPANY_SEED);
  const set = (k, v) => setC(prev => ({ ...prev, [k]: v }));

  return (
    <div style={{ maxWidth: 860, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 22 }}>
        <div>
          <p style={{ margin: "0 0 6px", fontSize: 12, color: "var(--muted)", letterSpacing: "0.18em", fontFamily: "var(--display)" }}>COMPANY</p>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>クリニック基本情報</h1>
        </div>
        <Button variant={edit ? "primary" : "ghost"} size="sm" icon={edit ? "check" : "doc"} onClick={() => setEdit(!edit)}>{edit ? "保存する" : "編集する"}</Button>
      </div>

      {/* カバー＋ロゴ */}
      <div style={{ position: "relative", marginBottom: 64 }}>
        <image-slot id="company-cover" style={{ width: "100%", height: 220, display: "block", border: "1.5px dashed color-mix(in oklab, var(--primary) 30%, var(--line))", borderRadius: 14, background: "var(--surface-2)" }} shape="rounded" radius="14" placeholder="カバー写真をドロップ（院内・外観など）"></image-slot>
        <div style={{ position: "absolute", left: 28, bottom: -44 }}>
          <div style={{ padding: 4, background: "var(--surface)", borderRadius: "50%", boxShadow: "0 8px 24px -12px rgba(60,30,40,.4)" }}>
            <image-slot id="company-logo" style={{ width: 84, height: 84, display: "block", border: "1.5px dashed color-mix(in oklab, var(--primary) 30%, var(--line))", borderRadius: "50%", background: "var(--surface-2)" }} shape="circle" placeholder="ロゴ"></image-slot>
          </div>
        </div>
      </div>

      {/* 概要 */}
      <CoCard title="クリニック紹介">
        {edit
          ? <textarea value={c.about} onChange={e => set("about", e.target.value)} rows={5} style={{ ...editInputJS, resize: "vertical", lineHeight: 2 }} />
          : <p style={{ margin: 0, fontSize: 14.5, color: "var(--ink-2)", lineHeight: 2.2, letterSpacing: "0.05em" }}>{c.about}</p>}
      </CoCard>

      {/* 基本情報テーブル */}
      <CoCard title="基本情報">
        <div style={{ display: "flex", flexDirection: "column" }}>
          <CoRow label="クリニック名" value={c.name} edit={edit} onChange={v => set("name", v)} />
          <CoRow label="運営法人" value={c.corp} edit={edit} onChange={v => set("corp", v)} />
          <CoRow label="代表者" value={c.director} edit={edit} onChange={v => set("director", v)} />
          <CoRow label="開院" value={c.established} edit={edit} onChange={v => set("established", v)} />
          <CoRow label="スタッフ数" value={c.staff} edit={edit} onChange={v => set("staff", v)} />
          <CoRow label="診療科目" value={c.departments.join("・")} edit={edit} onChange={v => set("departments", v.split(/[・,、]/).map(s => s.trim()).filter(Boolean))} />
        </div>
      </CoCard>

      {/* アクセス */}
      <CoCard title="所在地・アクセス">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <CoRow label="郵便番号" value={c.zip} edit={edit} onChange={v => set("zip", v)} narrow />
              <CoRow label="住所" value={c.address} edit={edit} onChange={v => set("address", v)} narrow />
              <CoRow label="アクセス" value={c.access} edit={edit} onChange={v => set("access", v)} narrow />
              <CoRow label="診療時間" value={c.hours} edit={edit} onChange={v => set("hours", v)} narrow />
              <CoRow label="休診日" value={c.closed} edit={edit} onChange={v => set("closed", v)} narrow />
            </div>
          </div>
          <image-slot id="company-map" style={{ width: "100%", height: 230, display: "block", border: "1.5px dashed color-mix(in oklab, var(--primary) 30%, var(--line))", borderRadius: 12, background: "var(--surface-2)" }} shape="rounded" radius="12" placeholder="地図・外観写真をドロップ"></image-slot>
        </div>
      </CoCard>

      {/* 当院の魅力 */}
      <CoCard title="当院で働く魅力">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {c.appeal.map((a, i) => (
            <div key={i} style={{ background: "var(--surface-2)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontFamily: "var(--display)", fontSize: 22, color: "var(--primary)", fontWeight: 500, marginBottom: 10 }}>0{i + 1}</div>
              {edit ? (
                <>
                  <input value={a.title} onChange={e => { const na = [...c.appeal]; na[i] = { ...a, title: e.target.value }; set("appeal", na); }} style={{ ...editInputJS, marginBottom: 8, fontWeight: 500 }} />
                  <textarea value={a.desc} onChange={e => { const na = [...c.appeal]; na[i] = { ...a, desc: e.target.value }; set("appeal", na); }} rows={3} style={{ ...editInputJS, resize: "vertical", lineHeight: 1.8, fontSize: 13 }} />
                </>
              ) : (
                <>
                  <div style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.04em", marginBottom: 8, lineHeight: 1.6 }}>{a.title}</div>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--ink-2)", lineHeight: 1.9, letterSpacing: "0.03em" }}>{a.desc}</p>
                </>
              )}
            </div>
          ))}
        </div>
      </CoCard>

      {/* 連絡先 */}
      <CoCard title="連絡先">
        <div style={{ display: "flex", flexDirection: "column" }}>
          <CoRow label="電話番号" value={c.tel} edit={edit} onChange={v => set("tel", v)} />
          <CoRow label="公式サイト" value={c.url} edit={edit} onChange={v => set("url", v)} link />
        </div>
      </CoCard>
      <div style={{ height: 30 }} />
    </div>
  );
}

function CoCard({ title, children }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 16 }}>
      <h2 style={{ margin: "0 0 18px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}
      </h2>
      {children}
    </div>
  );
}

function CoRow({ label, value, edit, onChange, link, narrow }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: narrow ? "84px 1fr" : "150px 1fr", gap: 16, padding: "13px 0", borderBottom: "1px solid var(--line)", alignItems: edit ? "center" : "baseline" }}>
      <span style={{ fontSize: 12.5, color: "var(--muted)", letterSpacing: "0.08em", paddingTop: edit ? 0 : 2 }}>{label}</span>
      {edit
        ? <input value={value} onChange={e => onChange(e.target.value)} style={editInputJS} />
        : link
          ? <a href={value} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "var(--primary-deep)", textDecoration: "none", letterSpacing: "0.03em", wordBreak: "break-all" }}>{value}</a>
          : <span style={{ fontSize: 14, color: "var(--ink)", lineHeight: 1.8, letterSpacing: "0.04em" }}>{value}</span>}
    </div>
  );
}

Object.assign(window, { CompanyScreen });
const editInputJS = { width: "100%", padding: "11px 14px", borderRadius: 6, border: "1px solid var(--line-strong)", fontSize: 14, fontFamily: "var(--sans)", color: "var(--ink)", background: "var(--surface)", outline: "none", boxSizing: "border-box", letterSpacing: "0.04em" };
