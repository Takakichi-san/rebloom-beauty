// ===== ReBloom — クリニック側：求人管理（Job Postings） =====
const { useState: useStatePost } = React;

// クリニック自身が公開している求人（ルミエール想定）
const MY_POSTINGS = [
  {
    id: "p1", title: "美容カウンセラー（受付・施術カウンセリング）", role: "カウンセラー", employ: "正社員",
    status: "公開中", salaryType: "月給", salaryMin: 28, salaryMax: 45, applicants: 6, views: 1240, posted: "2026.05.30",
    tags: ["未経験歓迎", "研修充実", "賞与年2回", "完全週休2日"], inexperienced: true, featured: true,
    summary: "お客様一人ひとりの「なりたい」に寄り添う、美容カウンセラーを募集します。接客経験を活かして美容業界デビューしませんか。",
    points: ["美容の知識は入社後の研修でしっかり習得できます", "インセンティブ制度あり・頑張りが評価されます", "産休育休の取得実績多数、長く働ける環境です"],
    detail: "来院されたお客様へのカウンセリング、施術プランのご提案、予約管理、簡単な受付業務をお任せします。先輩カウンセラーがマンツーマンで指導するため、未経験の方でも安心してスタートできます。",
    detailScope: "変更なし（採用時の業務に限る）", require: "高卒以上／接客・販売経験のある方歓迎（美容業界未経験OK）", welcome: "美容・コスメが好きな方、人と話すことが好きな方",
    workplace: "東京都中央区銀座6-10-1 ルミエールビル5F", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "10:00〜19:00", breakTime: "60分", overtime: "あり（月平均10時間程度）",
    holiday: "完全週休2日制（シフト制）、年末年始、有給休暇",
    insurance: ["健康保険", "厚生年金", "雇用保険", "労災保険"], allowance: "交通費全額支給、社員割引、資格取得支援、制服貸与", smoking: "屋内全面禁煙",
  },
  {
    id: "p2", title: "美容看護師（オペ・施術アシスタント）", role: "看護師", employ: "正社員",
    status: "公開中", salaryType: "月給", salaryMin: 35, salaryMax: 55, applicants: 3, views: 880, posted: "2026.06.01",
    tags: ["看護師資格必須", "日勤のみ", "夜勤なし", "高収入"], inexperienced: false,
    summary: "夜勤なし・日勤のみ。美容医療の最前線で、看護師としてのキャリアを磨きませんか。クリニック未経験の方も歓迎です。",
    points: ["夜勤・オンコールなしでワークライフバランス良好", "美容医療の専門知識・技術が身につきます", "前職給与を考慮、経験者は優遇します"],
    detail: "医師の診療補助、レーザー・注入施術のアシスタント、点滴・採血、施術前後のケアをお任せします。美容クリニック未経験の看護師の方には、基礎から研修を行います。",
    detailScope: "変更なし（採用時の業務に限る）", require: "正看護師または准看護師の資格をお持ちの方", welcome: "美容医療に興味のある方、接遇を大切にできる方",
    workplace: "東京都中央区銀座6-10-1 ルミエールビル5F", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "9:30〜18:30", breakTime: "60分", overtime: "あり（月平均5時間程度）",
    holiday: "週休2日制、夏季休暇、年末年始、有給休暇",
    insurance: ["健康保険", "厚生年金", "雇用保険", "労災保険"], allowance: "交通費全額支給、社員割引、学会参加支援、退職金制度", smoking: "屋内全面禁煙",
  },
  {
    id: "p3", title: "受付スタッフ（土日勤務できる方）", role: "受付", employ: "アルバイト・パート",
    status: "下書き", salaryType: "時給", salaryMin: 1300, salaryMax: 1600, hourly: "時給 1,300円〜1,600円", applicants: 0, views: 0, posted: "—",
    tags: ["未経験歓迎", "シフト制"], inexperienced: true,
    summary: "", points: ["", "", ""], detail: "", detailScope: "変更なし（採用時の業務に限る）", require: "", welcome: "",
    workplace: "", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "10:00〜19:00", breakTime: "60分", overtime: "なし", holiday: "シフト制",
    insurance: ["雇用保険", "労災保険"], allowance: "交通費支給", smoking: "屋内全面禁煙",
  },
];

// 公開済み求人票 → 求職者側の求人オブジェクトへ変換
function postingToJob(p) {
  const salary = p.hourly ? p.hourly : `${p.salaryType || "月給"} ${p.salaryMin}万円〜${p.salaryMax}万円`;
  const insLabel = (p.insurance && p.insurance.length >= 4) ? "社会保険完備" : (p.insurance || []).join("・");
  const benefit = [insLabel, ...(p.allowance ? p.allowance.split(/[、,]/).map(s => s.trim()).filter(Boolean) : [])].filter(Boolean);
  return {
    id: p.id, clinic: "lumiere", title: p.title, role: p.role, employ: p.employ,
    salary, salaryNum: p.salaryMin || 0,
    tags: p.tags || [], featured: !!p.featured, isNew: true,
    inexperienced: (p.tags || []).includes("未経験歓迎"),
    popular: p.views ? Math.round(p.views * 0.04) : 0, posted: "新着",
    summary: p.summary || "", points: (p.points || []).filter(x => x && x.trim()),
    detail: p.detail || "", require: p.require || "", welcome: p.welcome || "",
    hours: p.hours + (p.breakTime ? `（実働・休憩${p.breakTime}）` : ""), holiday: p.holiday || "",
    benefit: benefit.length ? benefit : ["社会保険完備", "交通費支給"],
  };
}

const EMPLOY_OPTIONS = ["正社員", "契約社員", "アルバイト・パート", "業務委託"];
const ROLE_OPTIONS = ["カウンセラー", "看護師", "受付", "エステ", "その他"];
const COMMON_TAGS = ["未経験歓迎", "研修充実", "賞与年2回", "完全週休2日", "日勤のみ", "夜勤なし", "高収入", "交通費支給", "社員割引", "20代活躍", "ブランクOK", "資格取得支援"];

function StatusPill({ status }) {
  const on = status === "公開中";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 500, letterSpacing: "0.08em",
      color: on ? "var(--note-teal)" : "var(--muted)",
    }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: on ? "var(--note-teal)" : "var(--line-strong)" }} />{status}
    </span>
  );
}

function PostingsScreen({ items, setItems }) {
  const [editing, setEditing] = useStatePost(null); // posting object or "new"

  const onSave = (data) => {
    if (data.id) setItems(prev => prev.map(p => p.id === data.id ? { ...p, ...data } : p));
    else setItems(prev => [{ ...data, id: "p" + (prev.length + 1), applicants: 0, views: 0, posted: "—" }, ...prev]);
    setEditing(null);
  };
  const onDelete = (id) => setItems(prev => prev.filter(p => p.id !== id));

  if (editing) return <PostingEditor posting={editing === "new" ? null : editing} onSave={onSave} onCancel={() => setEditing(null)} />;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 6 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>求人管理</h1>
          <p style={{ margin: "8px 0 0", fontSize: 13.5, color: "var(--muted)", letterSpacing: "0.05em" }}>
            公開中 <b style={{ color: "var(--ink)" }}>{items.filter(p => p.status === "公開中").length}</b> 件 · 下書き <b style={{ color: "var(--ink)" }}>{items.filter(p => p.status === "下書き").length}</b> 件
          </p>
        </div>
        <Button icon="plus" onClick={() => setEditing("new")}>求人票を作成</Button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28 }}>
        {items.map(p => (
          <div key={p.id} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 24, opacity: p.status === "下書き" ? 0.92 : 1 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                  <StatusPill status={p.status} />
                  <span style={{ fontSize: 12, color: "var(--muted)", letterSpacing: "0.05em" }}>公開日 {p.posted}</span>
                </div>
                <h3 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.04em", lineHeight: 1.5 }}>{p.title}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", fontSize: 13, color: "var(--ink-2)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}><Icon name="badge" size={15} color="var(--primary)" />{p.role}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}><Icon name="user" size={15} color="var(--primary)" />{p.employ}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}><Icon name="yen" size={15} color="var(--primary)" />{p.hourly || `月給 ${p.salaryMin}〜${p.salaryMax}万円`}</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <Button variant="ghost" size="sm" icon="doc" onClick={() => setEditing(p)}>編集</Button>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
              <Stat label="応募者" value={p.applicants} unit="名" />
              <Stat label="閲覧数" value={p.views.toLocaleString()} unit="回" />
              <Stat label="保存" value={p.status === "公開中" ? Math.round(p.views * 0.04) : 0} unit="人" />
              <button onClick={() => onDelete(p.id)} style={{ marginLeft: "auto", background: "transparent", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 12.5, letterSpacing: "0.06em", fontFamily: "var(--sans)" }}>削除</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, unit }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <span style={{ fontSize: 11.5, color: "var(--muted)", letterSpacing: "0.08em" }}>{label}</span>
      <span style={{ fontSize: 17, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 500, whiteSpace: "nowrap" }}>{value}<span style={{ fontSize: 11.5, color: "var(--muted)", marginLeft: 3, fontFamily: "var(--sans)" }}>{unit}</span></span>
    </div>
  );
}

function PostingEditor({ posting, onSave, onCancel }) {
  const DEFAULT_FORM = {
    title: "", role: "カウンセラー", employ: "正社員",
    tags: ["未経験歓迎"], status: "下書き",
    // 法定明示事項
    detail: "", detailScope: "変更なし（採用時の業務に限る）",
    contractType: "無期雇用（期間の定めなし）", renewalRule: "",
    probationHas: "あり", probationTerm: "3ヶ月（同条件）",
    workplace: "", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "10:00〜19:00", breakTime: "60分", overtime: "あり（月平均10時間程度）",
    holiday: "完全週休2日制（シフト制）、年末年始、有給休暇",
    salaryMin: 25, salaryMax: 40, salaryType: "月給",
    fixedOvertimeHas: "なし", fixedOvertime: "",
    allowance: "通勤手当、役職手当、インセンティブ",
    insurance: ["健康保険", "厚生年金", "雇用保険", "労災保険"],
    smoking: "屋内全面禁煙",
    // 任意
    summary: "", require: "", welcome: "",
    points: ["", "", ""],
  };
  const [f, setF] = useStatePost(posting ? { ...DEFAULT_FORM, ...posting } : DEFAULT_FORM);
  const set = (k, v) => setF(prev => ({ ...prev, [k]: v }));
  const toggleTag = (t) => setF(prev => ({ ...prev, tags: prev.tags.includes(t) ? prev.tags.filter(x => x !== t) : [...prev.tags, t] }));
  const toggleIns = (t) => setF(prev => ({ ...prev, insurance: prev.insurance.includes(t) ? prev.insurance.filter(x => x !== t) : [...prev.insurance, t] }));
  const isNew = !posting;
  const isFixedTerm = f.contractType.startsWith("有期");

  // 法定必須項目の充足チェック
  const reqChecks = [
    ["title", !!f.title.trim()],
    ["detail", !!f.detail.trim()],
    ["detailScope", !!f.detailScope.trim()],
    ["contractType", !!f.contractType],
    ["renewalRule", !isFixedTerm || !!f.renewalRule.trim()],
    ["workplace", !!f.workplace.trim()],
    ["workplaceScope", !!f.workplaceScope.trim()],
    ["hours", !!f.hours.trim()],
    ["breakTime", !!f.breakTime.trim()],
    ["overtime", !!f.overtime.trim()],
    ["holiday", !!f.holiday.trim()],
    ["salary", f.salaryMin > 0],
    ["fixedOvertime", f.fixedOvertimeHas === "なし" || !!f.fixedOvertime.trim()],
    ["insurance", f.insurance.length > 0],
    ["smoking", !!f.smoking.trim()],
  ];
  const filled = reqChecks.filter(c => c[1]).length;
  const total = reqChecks.length;
  const allOk = filled === total;

  const tryPublish = () => {
    if (!allOk) { alert(`法定明示事項に未入力の必須項目が ${total - filled} 件あります。\nすべて入力すると公開できます。`); return; }
    onSave({ ...f, status: "公開中", posted: f.posted && f.posted !== "—" ? f.posted : "2026.06.03" });
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <button onClick={onCancel} style={{ display: "flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 13.5, marginBottom: 18, fontFamily: "var(--sans)", padding: 0, letterSpacing: "0.06em" }}>
        <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Icon name="arrow" size={16} /></span>求人管理へ戻る
      </button>

      <h1 style={{ margin: "0 0 6px", fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>{isNew ? "求人票を作成" : "求人票を編集"}</h1>
      <p style={{ margin: "0 0 22px", fontSize: 13.5, color: "var(--muted)", letterSpacing: "0.05em" }}>掲載前にプレビューで内容を確認できます。</p>

      {/* 法令ガイド */}
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: "18px 20px", marginBottom: 16 }}>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--surface)", border: "1px solid var(--line-strong)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="doc" size={16} color="var(--primary-deep)" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)", letterSpacing: "0.06em", marginBottom: 6 }}>労働条件の明示について（職業安定法 第5条の4）</div>
          <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.9, letterSpacing: "0.04em" }}>
            求人の募集にあたっては、業務内容・契約期間・就業場所・労働時間・賃金・加入保険などの明示が法律で義務付けられています。<RequiredBadge inline />が付いた項目は必須です。
          </p>
        </div>
      </div>

      {/* 必須充足メーター */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: "16px 22px", marginBottom: 24 }}>
        <MatchRing value={Math.round(filled / total * 100)} size={48} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)", letterSpacing: "0.06em" }}>法定必須項目 {filled} / {total} 件 入力済み</div>
          <div style={{ fontSize: 12.5, color: allOk ? "var(--note-teal)" : "var(--muted)", marginTop: 4, letterSpacing: "0.04em" }}>
            {allOk ? "すべての必須項目が入力されています。公開できます。" : `あと ${total - filled} 件の必須項目を入力すると公開できます。`}
          </div>
        </div>
      </div>

      <EditCard title="基本情報">
        <EditField label="求人タイトル" required ok={!!f.title.trim()} hint="例：美容カウンセラー（受付・施術カウンセリング）">
          <input value={f.title} onChange={e => set("title", e.target.value)} placeholder="求人タイトルを入力" style={editInputJS} />
        </EditField>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
          <EditField label="職種"><SelectBox value={f.role} options={ROLE_OPTIONS} onChange={v => set("role", v)} /></EditField>
          <EditField label="雇用形態"><SelectBox value={f.employ} options={EMPLOY_OPTIONS} onChange={v => set("employ", v)} /></EditField>
        </div>
        <div style={{ marginTop: 16 }}>
          <EditField label="募集者の氏名・名称" required ok hint="登録クリニック名が自動で表示されます">
            <div style={{ ...editInputJS, background: "var(--surface-2)", color: "var(--ink-2)", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="badge" size={15} color="var(--primary)" />ルミエール美容クリニック 銀座院
            </div>
          </EditField>
        </div>
      </EditCard>

      {/* 写真 */}
      <EditCard title="クリニックの写真">
        <p style={{ margin: "-4px 0 16px", fontSize: 12.5, color: "var(--muted)", letterSpacing: "0.05em", lineHeight: 1.8 }}>
          候補者側の求人カード・求人詳細に表示されます。院内・スタッフ・施術風景などを掲載すると応募率が高まります。<span style={{ color: "var(--ink-2)" }}>1枚目がメイン写真</span>になります。
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr", gap: 12 }}>
          <image-slot id={`post-${f.id || "new"}-photo-main`} style={{ width: "100%", height: 180, display: "block", border: "1.5px dashed color-mix(in oklab, var(--primary) 32%, var(--line))", borderRadius: 10, background: "var(--surface-2)" }} shape="rounded" radius="10" placeholder="メイン写真をドロップ"></image-slot>
          <image-slot id={`post-${f.id || "new"}-photo-2`} style={{ width: "100%", height: 180, display: "block", border: "1.5px dashed color-mix(in oklab, var(--primary) 32%, var(--line))", borderRadius: 10, background: "var(--surface-2)" }} shape="rounded" radius="10" placeholder="写真を追加"></image-slot>
          <image-slot id={`post-${f.id || "new"}-photo-3`} style={{ width: "100%", height: 180, display: "block", border: "1.5px dashed color-mix(in oklab, var(--primary) 32%, var(--line))", borderRadius: 10, background: "var(--surface-2)" }} shape="rounded" radius="10" placeholder="写真を追加"></image-slot>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, fontSize: 11.5, color: "var(--muted)", letterSpacing: "0.04em" }}>
          <Icon name="check" size={13} color="var(--note-teal)" stroke={2.2} />対応形式：JPG / PNG・推奨サイズ 1200×800px 以上
        </div>
      </EditCard>

      {/* 法定明示事項 */}
      <EditCard title="募集事項（法定明示事項）">
        <EditField label="業務内容" required ok={!!f.detail.trim()} hint="従事すべき業務の内容を具体的に記載してください">
          <textarea value={f.detail} onChange={e => set("detail", e.target.value)} rows={4} placeholder="例：来院されたお客様へのカウンセリング、施術プランのご提案、予約管理、受付業務 など" style={{ ...editInputJS, resize: "vertical", lineHeight: 1.9 }} />
        </EditField>
        <div style={{ marginTop: 16 }}>
          <EditField label="業務内容の変更の範囲" required ok={!!f.detailScope.trim()} hint="2024年4月改正により明示が必須です">
            <input value={f.detailScope} onChange={e => set("detailScope", e.target.value)} style={editInputJS} />
          </EditField>
        </div>

        <Divider />

        <EditField label="契約期間" required ok={!!f.contractType}>
          <RadioRow value={f.contractType} options={["無期雇用（期間の定めなし）", "有期雇用（期間の定めあり）"]} onChange={v => set("contractType", v)} />
        </EditField>
        {isFixedTerm && (
          <div style={{ marginTop: 16 }}>
            <EditField label="契約更新の有無・基準" required ok={!!f.renewalRule.trim()} hint="有期契約の場合、更新上限や判断基準の明示が必須です">
              <input value={f.renewalRule} onChange={e => set("renewalRule", e.target.value)} placeholder="例：契約期間1年・更新あり（上限5年）。勤務成績・態度により判断" style={editInputJS} />
            </EditField>
          </div>
        )}
        <div style={{ marginTop: 16 }}>
          <EditField label="試用期間" required ok>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <RadioRow value={f.probationHas} options={["あり", "なし"]} onChange={v => set("probationHas", v)} compact />
              {f.probationHas === "あり" && <input value={f.probationTerm} onChange={e => set("probationTerm", e.target.value)} placeholder="期間・条件（例：3ヶ月／同条件）" style={{ ...editInputJS, flex: 1, minWidth: 200 }} />}
            </div>
          </EditField>
        </div>

        <Divider />

        <EditField label="就業場所" required ok={!!f.workplace.trim()}>
          <input value={f.workplace} onChange={e => set("workplace", e.target.value)} placeholder="例：東京都中央区銀座○-○-○ ルミエールビル5F" style={editInputJS} />
        </EditField>
        <div style={{ marginTop: 16 }}>
          <EditField label="就業場所の変更の範囲" required ok={!!f.workplaceScope.trim()} hint="2024年4月改正により明示が必須です">
            <input value={f.workplaceScope} onChange={e => set("workplaceScope", e.target.value)} style={editInputJS} />
          </EditField>
        </div>

        <Divider />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <EditField label="就業時間（始業・終業）" required ok={!!f.hours.trim()}>
            <input value={f.hours} onChange={e => set("hours", e.target.value)} placeholder="例：10:00〜19:00" style={editInputJS} />
          </EditField>
          <EditField label="休憩時間" required ok={!!f.breakTime.trim()}>
            <input value={f.breakTime} onChange={e => set("breakTime", e.target.value)} placeholder="例：60分" style={editInputJS} />
          </EditField>
        </div>
        <div style={{ marginTop: 16 }}>
          <EditField label="所定時間外労働（残業）" required ok={!!f.overtime.trim()}>
            <input value={f.overtime} onChange={e => set("overtime", e.target.value)} placeholder="例：あり（月平均10時間程度）／なし" style={editInputJS} />
          </EditField>
        </div>
        <div style={{ marginTop: 16 }}>
          <EditField label="休日・休暇" required ok={!!f.holiday.trim()}>
            <input value={f.holiday} onChange={e => set("holiday", e.target.value)} style={editInputJS} />
          </EditField>
        </div>

        <Divider />

        <EditField label="賃金" required ok={f.salaryMin > 0} hint="基本給に加え、各種手当を明示してください">
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <SelectBox value={f.salaryType} options={["月給", "日給", "時給"]} onChange={v => set("salaryType", v)} />
            <input type="number" value={f.salaryMin} onChange={e => set("salaryMin", +e.target.value)} style={{ ...editInputJS, width: 110 }} />
            <span style={{ color: "var(--muted)" }}>〜</span>
            <input type="number" value={f.salaryMax} onChange={e => set("salaryMax", +e.target.value)} style={{ ...editInputJS, width: 110 }} />
            <span style={{ color: "var(--ink-2)", fontSize: 14 }}>{f.salaryType === "時給" ? "円" : "万円"}</span>
          </div>
        </EditField>
        <div style={{ marginTop: 16 }}>
          <EditField label="固定残業代（みなし残業）" required ok={f.fixedOvertimeHas === "なし" || !!f.fixedOvertime.trim()} hint="採用する場合は、時間数・金額・超過分の支給を明示する必要があります">
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <RadioRow value={f.fixedOvertimeHas} options={["なし", "あり"]} onChange={v => set("fixedOvertimeHas", v)} compact />
              {f.fixedOvertimeHas === "あり" && <input value={f.fixedOvertime} onChange={e => set("fixedOvertime", e.target.value)} placeholder="例：月20時間分 3万円を含む。超過分は別途支給" style={{ ...editInputJS, flex: 1, minWidth: 220 }} />}
            </div>
          </EditField>
        </div>
        <div style={{ marginTop: 16 }}>
          <EditField label="諸手当" hint="任意（あれば記載）">
            <input value={f.allowance} onChange={e => set("allowance", e.target.value)} style={editInputJS} />
          </EditField>
        </div>

        <Divider />

        <EditField label="加入保険" required ok={f.insurance.length > 0}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
            {["健康保険", "厚生年金", "雇用保険", "労災保険"].map(t => {
              const on = f.insurance.includes(t);
              return (
                <button key={t} onClick={() => toggleIns(t)} style={{
                  border: `1px solid ${on ? "var(--primary)" : "var(--line-strong)"}`, background: on ? "var(--primary-soft)" : "transparent",
                  color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 999, padding: "8px 16px", fontSize: 12.5, cursor: "pointer",
                  fontFamily: "var(--sans)", letterSpacing: "0.06em", display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ width: 14, height: 14, borderRadius: 4, border: `1.5px solid ${on ? "var(--primary)" : "var(--muted)"}`, background: on ? "var(--primary)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>{on && <Icon name="check" size={9} color="#fff" stroke={2.6} />}</span>{t}
                </button>
              );
            })}
          </div>
        </EditField>
        <div style={{ marginTop: 16 }}>
          <EditField label="受動喫煙防止措置" required ok={!!f.smoking.trim()} hint="2020年4月の改正健康増進法・職業安定法により明示が必須です">
            <SelectBox value={f.smoking} options={["屋内全面禁煙", "屋内禁煙（喫煙専用室あり）", "喫煙可（喫煙室なし）", "対策なし"]} onChange={v => set("smoking", v)} />
          </EditField>
        </div>
      </EditCard>

      <EditCard title="アピールタグ">
        <p style={{ margin: "-4px 0 14px", fontSize: 12.5, color: "var(--muted)", letterSpacing: "0.05em" }}>求人カードに表示されます（最大6つ程度）。</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
          {COMMON_TAGS.map(t => {
            const on = f.tags.includes(t);
            return (
              <button key={t} onClick={() => toggleTag(t)} style={{
                border: `1px solid ${on ? "var(--primary)" : "var(--line-strong)"}`, background: on ? "var(--primary-soft)" : "transparent",
                color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 999, padding: "7px 15px", fontSize: 12.5, cursor: "pointer",
                fontFamily: "var(--sans)", letterSpacing: "0.06em", display: "inline-flex", alignItems: "center", gap: 5,
              }}>
                {on && <Icon name="check" size={12} color="var(--primary-deep)" stroke={2.4} />}{t}
              </button>
            );
          })}
        </div>
      </EditCard>

      <EditCard title="募集の魅力（任意）">
        <EditField label="この求人について" hint="候補者側の求人詳細に表示されます。職場の魅力やどんな方に来てほしいかを簡潔に。">
          <textarea value={f.summary} onChange={e => set("summary", e.target.value)} rows={3} placeholder="例：お客様一人ひとりの「なりたい」に嬄り添う、美容カウンセラーを募集します。" style={{ ...editInputJS, resize: "vertical", lineHeight: 1.9 }} />
        </EditField>
        <div style={{ marginTop: 20 }}>
          <EditField label="3つのポイント" hint="候補者側の求人詳細に番号付きで表示されます。記入した項目のみ表示されます。">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[0, 1, 2].map(i => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary-deep)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 14, flexShrink: 0, fontFamily: "var(--display)" }}>{i + 1}</span>
                  <input value={f.points[i] || ""} onChange={e => { const np = [...f.points]; np[i] = e.target.value; set("points", np); }} placeholder={["例：未経験でも研修でしっかり習得できます", "例：インセンティブ制度あり・頑張りが評価されます", "例：産休育休の取得実績多数、長く働けます"][i]} style={{ ...editInputJS, flex: 1 }} />
                </div>
              ))}
            </div>
          </EditField>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 20 }}>
          <EditField label="応募資格"><textarea value={f.require} onChange={e => set("require", e.target.value)} rows={3} placeholder="必須要件" style={{ ...editInputJS, resize: "vertical", lineHeight: 1.8 }} /></EditField>
          <EditField label="歓迎する人物像"><textarea value={f.welcome} onChange={e => set("welcome", e.target.value)} rows={3} placeholder="歓迎要件" style={{ ...editInputJS, resize: "vertical", lineHeight: 1.8 }} /></EditField>
        </div>
      </EditCard>

      <div style={{ height: 80 }} />
      <div style={{ position: "sticky", bottom: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 16, display: "flex", alignItems: "center", gap: 12, boxShadow: "0 18px 44px -28px rgba(140,77,56,.45)" }}>
        <span style={{ fontSize: 12.5, color: allOk ? "var(--note-teal)" : "var(--muted)", marginRight: "auto", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: 6 }}>
          {allOk ? <><Icon name="check" size={14} color="var(--note-teal)" stroke={2.2} />必須項目入力済み</> : `必須 残り ${total - filled} 件`}
        </span>
        <Button variant="ghost" size="md" onClick={() => onSave({ ...f, status: "下書き" })}>下書き保存</Button>
        <Button size="md" icon="check" onClick={tryPublish}>公開する</Button>
      </div>
    </div>
  );
}

// 必須バッジ
function RequiredBadge({ inline }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", verticalAlign: inline ? "middle" : "baseline",
      background: "var(--primary-soft)", color: "var(--primary-deep)", fontSize: 10.5, fontWeight: 500,
      padding: "2px 8px", borderRadius: 999, letterSpacing: "0.1em", margin: inline ? "0 2px" : 0, whiteSpace: "nowrap",
    }}>必須</span>
  );
}

function Divider() {
  return <div style={{ height: 1, background: "var(--line)", margin: "22px 0" }} />;
}

function RadioRow({ value, options, onChange, compact }) {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {options.map(o => {
        const on = value === o;
        return (
          <button key={o} onClick={() => onChange(o)} style={{
            border: `1px solid ${on ? "var(--primary)" : "var(--line-strong)"}`, background: on ? "var(--primary-soft)" : "transparent",
            color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 8, padding: compact ? "9px 18px" : "11px 18px", fontSize: 13, cursor: "pointer",
            fontFamily: "var(--sans)", letterSpacing: "0.05em", display: "inline-flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ width: 15, height: 15, borderRadius: "50%", border: `1.5px solid ${on ? "var(--primary)" : "var(--muted)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {on && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--primary)" }} />}
            </span>{o}
          </button>
        );
      })}
    </div>
  );
}

function EditCard({ title, children }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 16 }}>
      <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}
      </h2>
      {children}
    </div>
  );
}
function EditField({ label, hint, required, ok, children }) {
  return (
    <div>
      <label style={{ fontSize: 12.5, fontWeight: 500, color: "var(--ink-2)", display: "flex", alignItems: "center", gap: 8, marginBottom: 8, letterSpacing: "0.08em" }}>
        {label}
        {required && <RequiredBadge />}
        {required && ok && <Icon name="check" size={13} color="var(--note-teal)" stroke={2.4} />}
      </label>
      {children}
      {hint && <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6, letterSpacing: "0.04em", lineHeight: 1.7 }}>{hint}</div>}
    </div>
  );
}
function SelectBox({ value, options, onChange }) {
  return (
    <div style={{ position: "relative" }}>
      <select value={value} onChange={e => onChange(e.target.value)} style={{ ...editInputJS, appearance: "none", cursor: "pointer", paddingRight: 36 }}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--muted)" }}>▾</span>
    </div>
  );
}
const editInputJS = { width: "100%", padding: "11px 14px", borderRadius: 6, border: "1px solid var(--line-strong)", fontSize: 14, fontFamily: "var(--sans)", color: "var(--ink)", background: "var(--surface)", outline: "none", boxSizing: "border-box", letterSpacing: "0.04em" };

Object.assign(window, { PostingsScreen, MY_POSTINGS, postingToJob });
