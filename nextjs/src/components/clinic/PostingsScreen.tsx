"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { MatchRing } from "@/components/ui/MatchRing";
import { useAppStore } from "@/store/useAppStore";
import type { Posting } from "@/lib/types";

const EMPLOY_OPTIONS = ["正社員", "契約社員", "アルバイト・パート", "業務委託"];
const ROLE_OPTIONS = ["カウンセラー", "看護師", "受付", "エステ", "その他"];
const COMMON_TAGS = ["未経験歓迎", "研修充実", "賞与年2回", "完全週休2日", "日勤のみ", "夜勤なし", "高収入", "交通費支給", "社員割引", "20代活躍", "ブランクOK", "資格取得支援"];

function StatusPill({ status }: { status: string }) {
  const on = status === "公開中";
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 500, letterSpacing: "0.08em", color: on ? "var(--note-teal)" : "var(--muted)" }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: on ? "var(--note-teal)" : "var(--line-strong)" }} />{status}
    </span>
  );
}

function RequiredBadge({ inline }: { inline?: boolean }) {
  return <span style={{ display: "inline-flex", alignItems: "center", verticalAlign: inline ? "middle" : "baseline", background: "var(--primary-soft)", color: "var(--primary-deep)", fontSize: 10.5, fontWeight: 500, padding: "2px 8px", borderRadius: 999, margin: inline ? "0 2px" : 0, whiteSpace: "nowrap" }}>必須</span>;
}

function EditField({ label, hint, required, ok, children }: { label: string; hint?: string; required?: boolean; ok?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ fontSize: 12.5, fontWeight: 500, color: "var(--ink-2)", display: "flex", alignItems: "center", gap: 8, marginBottom: 8, letterSpacing: "0.08em" }}>
        {label}{required && <RequiredBadge />}{required && ok && <Icon name="check" size={13} color="var(--note-teal)" stroke={2.4} />}
      </label>
      {children}
      {hint && <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6, lineHeight: 1.7 }}>{hint}</div>}
    </div>
  );
}

const editInput: React.CSSProperties = { width: "100%", padding: "11px 14px", borderRadius: 6, border: "1px solid var(--line-strong)", fontSize: 14, fontFamily: "var(--sans)", color: "var(--ink)", background: "var(--surface)", outline: "none", boxSizing: "border-box", letterSpacing: "0.04em" };

function SelectBox({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <div style={{ position: "relative" }}>
      <select value={value} onChange={e => onChange(e.target.value)} style={{ ...editInput, appearance: "none", cursor: "pointer", paddingRight: 36 }}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <span style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--muted)" }}>▾</span>
    </div>
  );
}

function RadioRow({ value, options, onChange, compact }: { value: string; options: string[]; onChange: (v: string) => void; compact?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      {options.map(o => {
        const on = value === o;
        return (
          <button key={o} onClick={() => onChange(o)} style={{ border: `1px solid ${on ? "var(--primary)" : "var(--line-strong)"}`, background: on ? "var(--primary-soft)" : "transparent", color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 8, padding: compact ? "9px 18px" : "11px 18px", fontSize: 13, cursor: "pointer", fontFamily: "var(--sans)", display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 15, height: 15, borderRadius: "50%", border: `1.5px solid ${on ? "var(--primary)" : "var(--muted)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {on && <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--primary)" }} />}
            </span>{o}
          </button>
        );
      })}
    </div>
  );
}

const DEFAULT_FORM: Partial<Posting> = {
  title: "", role: "カウンセラー", employ: "正社員", tags: ["未経験歓迎"], status: "下書き",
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
  summary: "", require: "", welcome: "",
  points: ["", "", ""],
  applicants: 0, views: 0, posted: "—",
};

function PostingEditor({ posting, onSave, onCancel }: { posting: Posting | null; onSave: (d: Posting) => void; onCancel: () => void }) {
  const [f, setF] = useState<Partial<Posting>>(posting ? { ...DEFAULT_FORM, ...posting } : { ...DEFAULT_FORM });
  const set = (k: keyof Posting, v: unknown) => setF(prev => ({ ...prev, [k]: v }));
  const toggleTag = (t: string) => setF(prev => ({ ...prev, tags: (prev.tags || []).includes(t) ? (prev.tags || []).filter(x => x !== t) : [...(prev.tags || []), t] }));
  const toggleIns = (t: string) => setF(prev => ({ ...prev, insurance: (prev.insurance || []).includes(t) ? (prev.insurance || []).filter(x => x !== t) : [...(prev.insurance || []), t] }));
  const isFixedTerm = (f.contractType || "").startsWith("有期");

  const reqChecks = [
    !!f.title?.trim(), !!f.detail?.trim(), !!f.detailScope?.trim(), !!f.contractType,
    !isFixedTerm || !!f.renewalRule?.trim(), !!f.workplace?.trim(), !!f.workplaceScope?.trim(),
    !!f.hours?.trim(), !!f.breakTime?.trim(), !!f.overtime?.trim(), !!f.holiday?.trim(),
    (f.salaryMin || 0) > 0, f.fixedOvertimeHas === "なし" || !!f.fixedOvertime?.trim(),
    (f.insurance || []).length > 0, !!f.smoking?.trim(),
  ];
  const filled = reqChecks.filter(Boolean).length;
  const total = reqChecks.length;
  const allOk = filled === total;

  const tryPublish = () => {
    if (!allOk) { alert(`法定明示事項に未入力の必須項目が ${total - filled} 件あります。`); return; }
    onSave({ ...DEFAULT_FORM, ...f, status: "公開中", posted: f.posted && f.posted !== "—" ? f.posted : "2026.06.03" } as Posting);
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <button onClick={onCancel} style={{ display: "flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 13.5, marginBottom: 18, fontFamily: "var(--sans)", padding: 0 }}>
        <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Icon name="arrow" size={16} /></span>求人管理へ戻る
      </button>
      <h1 style={{ margin: "0 0 6px", fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>{posting ? "求人票を編集" : "求人票を作成"}</h1>
      <p style={{ margin: "0 0 22px", fontSize: 13.5, color: "var(--muted)" }}>掲載前にプレビューで内容を確認できます。</p>

      <div style={{ display: "flex", gap: 14, alignItems: "flex-start", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: "18px 20px", marginBottom: 16 }}>
        <Icon name="doc" size={16} color="var(--primary-deep)" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)", marginBottom: 6 }}>労働条件の明示について（職業安定法 第5条の4）</div>
          <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.9 }}>求人の募集にあたっては、業務内容・契約期間・就業場所・労働時間・賃金・加入保険などの明示が法律で義務付けられています。<RequiredBadge inline />が付いた項目は必須です。</p>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: "16px 22px", marginBottom: 24 }}>
        <MatchRing value={Math.round(filled / total * 100)} size={48} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500, color: "var(--ink)" }}>法定必須項目 {filled} / {total} 件 入力済み</div>
          <div style={{ fontSize: 12.5, color: allOk ? "var(--note-teal)" : "var(--muted)", marginTop: 4 }}>{allOk ? "すべての必須項目が入力されています。公開できます。" : `あと ${total - filled} 件の必須項目を入力すると公開できます。`}</div>
        </div>
      </div>

      {/* 基本情報 */}
      {[{ title: "基本情報" }].map(() => (
        <div key="basic" style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 16 }}>
          <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 24, height: 1, background: "var(--primary)" }} />基本情報</h2>
          <EditField label="求人タイトル" required ok={!!f.title?.trim()} hint="例：美容カウンセラー（受付・施術カウンセリング）">
            <input value={f.title || ""} onChange={e => set("title", e.target.value)} placeholder="求人タイトルを入力" style={editInput} />
          </EditField>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
            <EditField label="職種"><SelectBox value={f.role || "カウンセラー"} options={ROLE_OPTIONS} onChange={v => set("role", v)} /></EditField>
            <EditField label="雇用形態"><SelectBox value={f.employ || "正社員"} options={EMPLOY_OPTIONS} onChange={v => set("employ", v)} /></EditField>
          </div>
        </div>
      ))}

      {/* 募集事項 */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 16 }}>
        <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 24, height: 1, background: "var(--primary)" }} />募集事項（法定明示事項）</h2>
        <EditField label="業務内容" required ok={!!f.detail?.trim()} hint="従事すべき業務の内容を具体的に記載してください">
          <textarea value={f.detail || ""} onChange={e => set("detail", e.target.value)} rows={4} placeholder="例：来院されたお客様へのカウンセリング、施術プランのご提案、予約管理、受付業務 など" style={{ ...editInput, resize: "vertical", lineHeight: 1.9 }} />
        </EditField>
        <div style={{ marginTop: 16 }}>
          <EditField label="業務内容の変更の範囲" required ok={!!f.detailScope?.trim()} hint="2024年4月改正により明示が必須です">
            <input value={f.detailScope || ""} onChange={e => set("detailScope", e.target.value)} style={editInput} />
          </EditField>
        </div>
        <div style={{ height: 1, background: "var(--line)", margin: "22px 0" }} />
        <EditField label="就業場所" required ok={!!f.workplace?.trim()}>
          <input value={f.workplace || ""} onChange={e => set("workplace", e.target.value)} placeholder="例：東京都中央区銀座○-○-○" style={editInput} />
        </EditField>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
          <EditField label="就業時間" required ok={!!f.hours?.trim()}>
            <input value={f.hours || ""} onChange={e => set("hours", e.target.value)} style={editInput} />
          </EditField>
          <EditField label="休日・休暇" required ok={!!f.holiday?.trim()}>
            <input value={f.holiday || ""} onChange={e => set("holiday", e.target.value)} style={editInput} />
          </EditField>
        </div>
        <div style={{ height: 1, background: "var(--line)", margin: "22px 0" }} />
        <EditField label="賃金" required ok={(f.salaryMin || 0) > 0}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <SelectBox value={f.salaryType || "月給"} options={["月給", "日給", "時給"]} onChange={v => set("salaryType", v)} />
            <input type="number" value={f.salaryMin || ""} onChange={e => set("salaryMin", +e.target.value)} style={{ ...editInput, width: 110 }} />
            <span style={{ color: "var(--muted)" }}>〜</span>
            <input type="number" value={f.salaryMax || ""} onChange={e => set("salaryMax", +e.target.value)} style={{ ...editInput, width: 110 }} />
            <span style={{ color: "var(--ink-2)", fontSize: 14 }}>万円</span>
          </div>
        </EditField>
        <div style={{ height: 1, background: "var(--line)", margin: "22px 0" }} />
        <EditField label="加入保険" required ok={(f.insurance || []).length > 0}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
            {["健康保険", "厚生年金", "雇用保険", "労災保険"].map(t => {
              const on = (f.insurance || []).includes(t);
              return <button key={t} onClick={() => toggleIns(t)} style={{ border: `1px solid ${on ? "var(--primary)" : "var(--line-strong)"}`, background: on ? "var(--primary-soft)" : "transparent", color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 999, padding: "8px 16px", fontSize: 12.5, cursor: "pointer", fontFamily: "var(--sans)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, border: `1.5px solid ${on ? "var(--primary)" : "var(--muted)"}`, background: on ? "var(--primary)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>{on && <Icon name="check" size={9} color="#fff" stroke={2.6} />}</span>{t}
              </button>;
            })}
          </div>
        </EditField>
        <div style={{ marginTop: 16 }}>
          <EditField label="受動喫煙防止措置" required ok={!!f.smoking?.trim()} hint="2020年4月の改正健康増進法・職業安定法により明示が必須です">
            <SelectBox value={f.smoking || "屋内全面禁煙"} options={["屋内全面禁煙", "屋内禁煙（喫煙専用室あり）", "喫煙可（喫煙室なし）", "対策なし"]} onChange={v => set("smoking", v)} />
          </EditField>
        </div>
      </div>

      {/* アピールタグ */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 16 }}>
        <h2 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", display: "flex", alignItems: "center", gap: 12 }}><span style={{ width: 24, height: 1, background: "var(--primary)" }} />アピールタグ</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
          {COMMON_TAGS.map(t => {
            const on = (f.tags || []).includes(t);
            return <button key={t} onClick={() => toggleTag(t)} style={{ border: `1px solid ${on ? "var(--primary)" : "var(--line-strong)"}`, background: on ? "var(--primary-soft)" : "transparent", color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 999, padding: "7px 15px", fontSize: 12.5, cursor: "pointer", fontFamily: "var(--sans)", display: "inline-flex", alignItems: "center", gap: 5 }}>
              {on && <Icon name="check" size={12} color="var(--primary-deep)" stroke={2.4} />}{t}
            </button>;
          })}
        </div>
      </div>

      <div style={{ height: 80 }} />
      <div style={{ position: "sticky", bottom: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 16, display: "flex", alignItems: "center", gap: 12, boxShadow: "0 18px 44px -28px rgba(140,77,56,.45)" }}>
        <span style={{ fontSize: 12.5, color: allOk ? "var(--note-teal)" : "var(--muted)", marginRight: "auto", display: "flex", alignItems: "center", gap: 6 }}>
          {allOk ? <><Icon name="check" size={14} color="var(--note-teal)" stroke={2.2} />必須項目入力済み</> : `必須 残り ${total - filled} 件`}
        </span>
        <Button variant="ghost" size="md" onClick={() => onSave({ ...DEFAULT_FORM, ...f, status: "下書き" } as Posting)}>下書き保存</Button>
        <Button size="md" icon="check" onClick={tryPublish}>公開する</Button>
      </div>
    </div>
  );
}

export function PostingsScreen() {
  const { postings, setPostings } = useAppStore();
  const [editing, setEditing] = useState<Posting | "new" | null>(null);

  const onSave = (data: Posting) => {
    if (data.id) setPostings(postings.map(p => p.id === data.id ? { ...p, ...data } : p));
    else setPostings([{ ...data, id: "p" + (postings.length + 1) }, ...postings]);
    setEditing(null);
  };
  const onDelete = (id: string) => setPostings(postings.filter(p => p.id !== id));

  if (editing) return <PostingEditor posting={editing === "new" ? null : editing} onSave={onSave} onCancel={() => setEditing(null)} />;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 6 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>求人管理</h1>
          <p style={{ margin: "8px 0 0", fontSize: 13.5, color: "var(--muted)" }}>公開中 <b style={{ color: "var(--ink)" }}>{postings.filter(p => p.status === "公開中").length}</b> 件 · 下書き <b style={{ color: "var(--ink)" }}>{postings.filter(p => p.status === "下書き").length}</b> 件</p>
        </div>
        <Button icon="plus" onClick={() => setEditing("new")}>求人票を作成</Button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 28 }}>
        {postings.map(p => (
          <div key={p.id} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 24, opacity: p.status === "下書き" ? 0.92 : 1 }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                  <StatusPill status={p.status} />
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>公開日 {p.posted}</span>
                </div>
                <h3 style={{ margin: "0 0 12px", fontSize: 18, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", lineHeight: 1.5 }}>{p.title}</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px 14px", fontSize: 13, color: "var(--ink-2)" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="badge" size={15} color="var(--primary)" />{p.role}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="user" size={15} color="var(--primary)" />{p.employ}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="yen" size={15} color="var(--primary)" />{p.hourly || `月給 ${p.salaryMin}〜${p.salaryMax}万円`}</span>
                </div>
              </div>
              <Button variant="ghost" size="sm" icon="doc" onClick={() => setEditing(p)}>編集</Button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 18, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
              {[["応募者", p.applicants, "名"], ["閲覧数", (p.views || 0).toLocaleString(), "回"], ["保存", p.status === "公開中" ? Math.round((p.views || 0) * 0.04) : 0, "人"]].map(([l, v, u]) => (
                <div key={l as string} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <span style={{ fontSize: 11.5, color: "var(--muted)", letterSpacing: "0.08em" }}>{l}</span>
                  <span style={{ fontSize: 17, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 500 }}>{v}<span style={{ fontSize: 11.5, color: "var(--muted)", marginLeft: 3, fontFamily: "var(--sans)" }}>{u}</span></span>
                </div>
              ))}
              <button onClick={() => onDelete(p.id)} style={{ marginLeft: "auto", background: "transparent", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 12.5, fontFamily: "var(--sans)" }}>削除</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
