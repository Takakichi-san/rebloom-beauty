"use client";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { MatchRing } from "@/components/ui/MatchRing";
import { ME } from "@/lib/data";

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 18 }}>
      {title && <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}</h2>}
      {children}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 7 }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid var(--line)", fontSize: 14.5, fontFamily: "var(--sans)", color: "var(--ink)", background: "var(--bg)", outline: "none", boxSizing: "border-box" };

function LineLinkCard() {
  const [linked, setLinked] = useState(false);
  const [notify, setNotify] = useState({ message: true, scout: true, status: true });
  const NOTI: [keyof typeof notify, string, string][] = [
    ["message", "メッセージの受信", "クリニックから新着メッセージが届いたとき"],
    ["scout", "スカウトの受信", "クリニックからスカウトが届いたとき"],
    ["status", "選考状況の更新", "書類選考の通過・面談確定など"],
  ];

  if (!linked) {
    return (
      <div style={{ border: "1px solid color-mix(in oklab, var(--line-green) 35%, var(--line))", borderRadius: "var(--card-radius)", padding: 24, marginBottom: 18, background: "color-mix(in oklab, var(--line-green) 5%, var(--surface))" }}>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--line-green)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="chat" size={24} color="#fff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em" }}>LINEと連携する</h2>
              <span style={{ fontSize: 10.5, fontWeight: 500, color: "var(--primary-deep)", background: "var(--primary-soft)", borderRadius: 999, padding: "2px 9px" }}>おすすめ</span>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 2, letterSpacing: "0.04em" }}>クリニックからのメッセージやスカウトを、普段お使いのLINEですぐに受け取れます。大切な連絡を見逃しません。</p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18, paddingTop: 18, borderTop: "1px solid color-mix(in oklab, var(--line-green) 22%, var(--line))" }}>
          <span style={{ fontSize: 12, color: "var(--muted)", marginRight: "auto", display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="check" size={13} color="var(--line-green)" stroke={2.2} />LINEアカウントは公開されません
          </span>
          <button onClick={() => setLinked(true)} style={{ background: "var(--line-green)", color: "#fff", border: "none", borderRadius: 6, padding: "12px 24px", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "var(--sans)", letterSpacing: "0.1em", display: "inline-flex", alignItems: "center", gap: 9 }}>
            <Icon name="chat" size={18} color="#fff" />LINEで連携
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ border: "1px solid color-mix(in oklab, var(--line-green) 40%, var(--line))", borderRadius: "var(--card-radius)", padding: 24, marginBottom: 18, background: "var(--surface)" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--line-green)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="chat" size={22} color="#fff" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em" }}>LINE連携</h2>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 500, color: "var(--line-green)" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--line-green)" }} />連携中
            </span>
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4 }}>佐藤 美咲 さんのLINEに通知します</div>
        </div>
        <button onClick={() => setLinked(false)} style={{ background: "transparent", border: "1px solid var(--line-strong)", borderRadius: 6, padding: "9px 16px", fontSize: 12.5, color: "var(--ink-2)", cursor: "pointer", fontFamily: "var(--sans)" }}>連携を解除</button>
      </div>
      <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 12 }}>LINEに通知する内容</div>
        {NOTI.map(([key, label, desc]) => (
          <div key={key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, color: "var(--ink)", fontWeight: 500 }}>{label}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{desc}</div>
            </div>
            <button onClick={() => setNotify(p => ({ ...p, [key]: !p[key] }))} style={{ width: 46, height: 27, borderRadius: 999, border: "none", cursor: "pointer", padding: 3, flexShrink: 0, background: notify[key] ? "var(--line-green)" : "var(--line-strong)", transition: "background .18s", position: "relative" }}>
              <span style={{ display: "block", width: 21, height: 21, borderRadius: "50%", background: "#fff", transform: notify[key] ? "translateX(19px)" : "translateX(0)", transition: "transform .18s", boxShadow: "0 1px 3px rgba(0,0,0,.2)" }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfileScreen() {
  const m = ME;
  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>マイプロフィール</h1>
        <Button variant="ghost" size="sm" icon="check">変更を保存</Button>
      </div>
      <p style={{ margin: "0 0 22px", fontSize: 14, color: "var(--muted)" }}>プロフィールを充実させると、クリニックからスカウトが届きやすくなります。</p>

      <LineLinkCard />

      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 16, padding: "18px 22px", marginBottom: 18, display: "flex", alignItems: "center", gap: 18 }}>
        <MatchRing value={m.completion} size={56} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--ink)", marginBottom: 4 }}>プロフィール完成度 {m.completion}%</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>「資格・スキル」を追加すると完成度が上がります。</div>
        </div>
        <Button variant="soft" size="sm" icon="plus">項目を追加</Button>
      </div>

      <Card>
        <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 22 }}>
          <Avatar name={m.name} color="#9c5f6e" size={72} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--serif)" }}>{m.name}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{m.kana}・{m.age}歳・{m.area}</div>
            <div style={{ marginTop: 8 }}><Tag tone="new">{m.status}</Tag></div>
          </div>
          <button style={{ border: "1px solid var(--line)", background: "var(--surface)", borderRadius: 10, padding: "8px 12px", cursor: "pointer", fontSize: 12.5, color: "var(--ink-2)", fontFamily: "var(--sans)" }}>写真を変更</button>
        </div>
        <Field label="ひとことアピール">
          <input defaultValue={m.headline} style={inputStyle} />
        </Field>
      </Card>

      <Card title="希望条件">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="希望職種">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {m.wantRole.map(r => <Tag key={r} tone="accent">{r}</Tag>)}
            </div>
          </Field>
          <Field label="雇用形態"><div style={{ padding: "11px 14px", borderRadius: 10, border: "1px solid var(--line)", fontSize: 14.5, color: "var(--ink)", background: "var(--bg)" }}>{m.wantEmploy}</div></Field>
          <Field label="希望エリア"><div style={{ padding: "11px 14px", borderRadius: 10, border: "1px solid var(--line)", fontSize: 14.5, color: "var(--ink)", background: "var(--bg)" }}>{m.wantArea}</div></Field>
          <Field label="資格・スキル">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {m.qualifications.map(q => <span key={q} style={{ background: "var(--surface-2)", color: "var(--ink-2)", fontSize: 13, padding: "6px 13px", borderRadius: 999 }}>{q}</span>)}
            </div>
          </Field>
        </div>
      </Card>

      <Card title="応募書類">
        <p style={{ margin: "-6px 0 18px", fontSize: 13, color: "var(--muted)", lineHeight: 1.9 }}>履歴書・職務経歴書を登録しておくと、応募時にワンタップで提出できます。</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ border: "1px solid var(--line-strong)", borderRadius: "var(--card-radius)", padding: 16 }}>
            <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.12em", marginBottom: 12 }}>履歴書</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 48, borderRadius: 4, background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="doc" size={20} color="var(--primary-deep)" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: "var(--ink)", fontWeight: 500 }}>履歴書_佐藤美咲.pdf</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "var(--note-teal)" }}><Icon name="check" size={12} stroke={2.4} />登録済み</span>
                  <span>248 KB・2026.05.28</span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ border: "1.5px dashed color-mix(in oklab, var(--primary) 32%, var(--line))", borderRadius: "var(--card-radius)", padding: "26px 18px", textAlign: "center", cursor: "pointer", background: "var(--surface-2)" }}>
            <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.12em", marginBottom: 14 }}>職務経歴書</div>
            <div style={{ width: 44, height: 44, margin: "0 auto 12px", borderRadius: "50%", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="plus" size={20} color="var(--primary)" />
            </div>
            <div style={{ fontSize: 13.5, color: "var(--ink-2)" }}>ファイルを選択</div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>またはドラッグ＆ドロップ</div>
          </div>
        </div>
      </Card>

      <Card title="職務経歴">
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {m.career.map((c, i) => (
            <div key={i} style={{ display: "flex", gap: 16, paddingBottom: i < m.career.length - 1 ? 18 : 0 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
                <span style={{ width: 11, height: 11, borderRadius: "50%", border: "2px solid var(--primary)", background: "var(--surface)" }} />
                {i < m.career.length - 1 && <span style={{ width: 2, flex: 1, background: "var(--line)", marginTop: 4 }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, color: "var(--muted)", fontFamily: "var(--mono)" }}>{c.period}</div>
                <div style={{ fontSize: 15.5, fontWeight: 600, color: "var(--ink)", margin: "3px 0 5px" }}>{c.title}</div>
                <div style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.7 }}>{c.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="自己PR">
        <textarea defaultValue={m.pr} rows={4} style={{ ...inputStyle, resize: "vertical", lineHeight: 1.8 }} />
      </Card>
      <div style={{ height: 20 }} />
    </div>
  );
}
