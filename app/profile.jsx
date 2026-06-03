// ===== BIEN — 求職者プロフィール登録 =====
function ProfileScreen() {
  const m = ME;
  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>マイプロフィール</h1>
        <Button variant="ghost" size="sm" icon="check">変更を保存</Button>
      </div>
      <p style={{ margin: "0 0 22px", fontSize: 14, color: "var(--muted)" }}>プロフィールを充実させると、クリニックからスカウトが届きやすくなります。</p>

      {/* LINE連携 */}
      <LineLinkCard />

      {/* 完成度 */}
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 16, padding: "18px 22px", marginBottom: 18, display: "flex", alignItems: "center", gap: 18 }}>
        <MatchRing value={m.completion} size={56} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: "var(--ink)", marginBottom: 4 }}>プロフィール完成度 {m.completion}%</div>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>「資格・スキル」を追加すると完成度が上がります。</div>
        </div>
        <Button variant="soft" size="sm" icon="plus">項目を追加</Button>
      </div>

      {/* 基本情報 */}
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
          <input defaultValue={m.headline} style={inputStyleJS} />
        </Field>
      </Card>

      {/* 希望条件 */}
      <Card title="希望条件">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="希望職種">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {m.wantRole.map(r => <Tag key={r} tone="accent">{r}</Tag>)}
              <button style={addChipStyleJS}><Icon name="plus" size={12} />追加</button>
            </div>
          </Field>
          <Field label="雇用形態"><div style={pillReadStyleJS}>{m.wantEmploy}</div></Field>
          <Field label="希望エリア"><div style={pillReadStyleJS}>{m.wantArea}</div></Field>
          <Field label="資格・スキル">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {m.qualifications.map(qf => <span key={qf} style={chipReadStyleJS}>{qf}</span>)}
              <button style={addChipStyleJS}><Icon name="plus" size={12} />追加</button>
            </div>
          </Field>
        </div>
      </Card>

      {/* 応募書類アップロード */}
      <Card title="応募書類">
        <p style={{ margin: "-6px 0 18px", fontSize: 13, color: "var(--muted)", lineHeight: 1.9, letterSpacing: "0.06em" }}>履歴書・職務経歴書を登録しておくと、応募時にワンタップで提出できます。</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <UploadSlot id="resume" label="履歴書" preset={{ name: "履歴書_佐藤美咲.pdf", size: "248 KB", date: "2026.05.28" }} />
          <UploadSlot id="cv" label="職務経歴書" />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14, fontSize: 12, color: "var(--muted)", letterSpacing: "0.05em" }}>
          <Icon name="check" size={13} color="var(--note-teal)" stroke={2.2} />
          対応形式：PDF / Word（.doc, .docx）・1ファイル 10MB まで。クリニックにしか公開されません。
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
        <button style={{ ...addChipStyleJS, marginTop: 16 }}><Icon name="plus" size={13} />職歴を追加</button>
      </Card>

      {/* 自己PR */}
      <Card title="自己PR">
        <textarea defaultValue={m.pr} rows={4} style={{ ...inputStyleJS, resize: "vertical", lineHeight: 1.8 }} />
      </Card>
      <div style={{ height: 20 }} />
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 28, marginBottom: 18 }}>
      {title && <h2 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}</h2>}
      {children}
    </div>
  );
}
function Field({ label, children }) {
  return (
    <div>
      <label style={{ fontSize: 12.5, fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 7 }}>{label}</label>
      {children}
    </div>
  );
}
const inputStyleJS = { width: "100%", padding: "11px 14px", borderRadius: 10, border: "1px solid var(--line)", fontSize: 14.5, fontFamily: "var(--sans)", color: "var(--ink)", background: "var(--bg)", outline: "none", boxSizing: "border-box" };
const pillReadStyleJS = { padding: "11px 14px", borderRadius: 10, border: "1px solid var(--line)", fontSize: 14.5, color: "var(--ink)", background: "var(--bg)" };
const chipReadStyleJS = { background: "var(--surface-2)", color: "var(--ink-2)", fontSize: 13, padding: "6px 13px", borderRadius: 999 };
const addChipStyleJS = { display: "inline-flex", alignItems: "center", gap: 4, background: "transparent", color: "var(--primary)", border: "1px dashed color-mix(in oklab, var(--primary) 45%, var(--line))", fontSize: 13, fontWeight: 600, padding: "6px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "var(--sans)" };

function UploadSlot({ id, label, preset }) {
  const [file, setFile] = React.useState(preset || null);
  const [drag, setDrag] = React.useState(false);
  const inputRef = React.useRef(null);

  const fmtSize = (bytes) => bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  const today = () => { const d = new Date(); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`; };
  const accept = (f) => { if (!f) return; setFile({ name: f.name, size: typeof f.size === "number" ? fmtSize(f.size) : f.size, date: today() }); };

  if (file) {
    return (
      <div style={{ border: "1px solid var(--line-strong)", borderRadius: "var(--card-radius)", padding: 16, background: "var(--surface)" }}>
        <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.12em", marginBottom: 12 }}>{label}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 48, borderRadius: 4, background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="doc" size={20} color="var(--primary-deep)" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, color: "var(--ink)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", letterSpacing: "0.03em" }}>{file.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "var(--note-teal)" }}><Icon name="check" size={12} stroke={2.4} />登録済み</span>
              <span>{file.size}・{file.date}</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
          <button onClick={() => inputRef.current && inputRef.current.click()} style={docBtnJS}>差し替え</button>
          <button onClick={() => alert("プレビュー（ダミー）")} style={docBtnJS}>表示</button>
          <button onClick={() => setFile(null)} style={{ ...docBtnJS, marginLeft: "auto", color: "var(--muted)" }}>削除</button>
        </div>
        <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={e => accept(e.target.files && e.target.files[0])} />
      </div>
    );
  }

  return (
    <div
      onClick={() => inputRef.current && inputRef.current.click()}
      onDragOver={e => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); setDrag(false); accept(e.dataTransfer.files && e.dataTransfer.files[0]); }}
      style={{
        border: `1.5px dashed ${drag ? "var(--primary)" : "color-mix(in oklab, var(--primary) 32%, var(--line))"}`,
        borderRadius: "var(--card-radius)", padding: "26px 18px", textAlign: "center", cursor: "pointer",
        background: drag ? "var(--primary-soft)" : "var(--surface-2)", transition: "background .15s, border-color .15s",
      }}>
      <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.12em", marginBottom: 14 }}>{label}</div>
      <div style={{ width: 44, height: 44, margin: "0 auto 12px", borderRadius: "50%", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name="plus" size={20} color="var(--primary)" />
      </div>
      <div style={{ fontSize: 13.5, color: "var(--ink-2)", letterSpacing: "0.05em" }}>ファイルを選択</div>
      <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>またはドラッグ＆ドロップ</div>
      <input ref={inputRef} type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={e => accept(e.target.files && e.target.files[0])} />
    </div>
  );
}
const docBtnJS = { background: "transparent", border: "1px solid var(--line-strong)", borderRadius: 4, padding: "7px 14px", fontSize: 12.5, fontWeight: 500, color: "var(--ink-2)", cursor: "pointer", fontFamily: "var(--sans)", letterSpacing: "0.06em" };

function LineLinkCard() {
  const [linked, setLinked] = React.useState(false);
  const [notify, setNotify] = React.useState({ message: true, scout: true, status: true });

  if (!linked) {
    return (
      <div style={{ border: "1px solid color-mix(in oklab, var(--line-green) 35%, var(--line))", borderRadius: "var(--card-radius)", padding: 24, marginBottom: 18, background: "color-mix(in oklab, var(--line-green) 5%, var(--surface))" }}>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <LineGlyph size={46} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em" }}>LINEと連携する</h2>
              <span style={{ fontSize: 10.5, fontWeight: 500, color: "var(--primary-deep)", background: "var(--primary-soft)", borderRadius: 999, padding: "2px 9px", letterSpacing: "0.08em" }}>おすすめ</span>
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: "var(--ink-2)", lineHeight: 2, letterSpacing: "0.04em" }}>
              クリニックからのメッセージやスカウトを、普段お使いのLINEですぐに受け取れます。大切な連絡を見逃しません。
            </p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18, paddingTop: 18, borderTop: "1px solid color-mix(in oklab, var(--line-green) 22%, var(--line))" }}>
          <span style={{ fontSize: 12, color: "var(--muted)", letterSpacing: "0.04em", marginRight: "auto", display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="check" size={13} color="var(--line-green)" stroke={2.2} />LINEアカウントは公開されません
          </span>
          <button onClick={() => setLinked(true)} style={{
            background: "var(--line-green)", color: "#fff", border: "none", borderRadius: 6, padding: "12px 24px",
            fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "var(--sans)", letterSpacing: "0.1em",
            display: "inline-flex", alignItems: "center", gap: 9,
          }}
            onMouseEnter={e => e.currentTarget.style.filter = "brightness(0.95)"}
            onMouseLeave={e => e.currentTarget.style.filter = "none"}>
            <LineGlyph size={18} mono />LINEで連携
          </button>
        </div>
      </div>
    );
  }

  const NOTI = [
    ["message", "メッセージの受信", "クリニックから新着メッセージが届いたとき"],
    ["scout", "スカウトの受信", "クリニックからスカウトが届いたとき"],
    ["status", "選考状況の更新", "書類選考の通過・面談確定など"],
  ];

  return (
    <div style={{ border: "1px solid color-mix(in oklab, var(--line-green) 40%, var(--line))", borderRadius: "var(--card-radius)", padding: 24, marginBottom: 18, background: "var(--surface)" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <LineGlyph size={44} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 16.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.08em" }}>LINE連携</h2>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 500, color: "var(--line-green)", letterSpacing: "0.06em" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--line-green)" }} />連携中
            </span>
          </div>
          <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4, letterSpacing: "0.04em" }}>佐藤 美咲 さんのLINEに通知します</div>
        </div>
        <button onClick={() => setLinked(false)} style={{ background: "transparent", border: "1px solid var(--line-strong)", borderRadius: 6, padding: "9px 16px", fontSize: 12.5, color: "var(--ink-2)", cursor: "pointer", fontFamily: "var(--sans)", letterSpacing: "0.06em" }}>連携を解除</button>
      </div>

      <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 12 }}>LINEに通知する内容</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {NOTI.map(([key, label, desc]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: "var(--ink)", fontWeight: 500, letterSpacing: "0.04em" }}>{label}</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, letterSpacing: "0.03em" }}>{desc}</div>
              </div>
              <Toggle on={notify[key]} onChange={() => setNotify(p => ({ ...p, [key]: !p[key] }))} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// LINEを想起させる吹き出しグリフ（ロゴの直接複製は避け、汎用表現）
function LineGlyph({ size = 44, mono = false }) {
  const bg = mono ? "transparent" : "var(--line-green)";
  const fg = mono ? "#fff" : "#fff";
  return (
    <div style={{ width: size, height: size, borderRadius: mono ? 0 : 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size * (mono ? 1 : 0.6)} height={size * (mono ? 1 : 0.6)} viewBox="0 0 24 24" fill="none">
        <path d="M12 4C6.8 4 3 7.4 3 11.4c0 3.6 3 6.6 7.2 7.2.3.06.7.2.8.46.07.24.05.6.02.84l-.13.8c-.04.24-.2.94.83.5 1.03-.43 5.5-3.24 7.5-5.55 1.4-1.5 1.95-3.05 1.95-4.7C20.99 7.4 17.2 4 12 4z" fill={fg} />
        <path d="M9.6 10v3.2M9.6 10H8m6.4 0v3.2l-2.2-3.2v3.2m4-3.2h-1.5m1.5 0v3.2m0-3.2h1.4m-1.4 1.6h1.1m-7.7 1.6H8" stroke="var(--line-green)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={onChange} style={{
      width: 46, height: 27, borderRadius: 999, border: "none", cursor: "pointer", padding: 3, flexShrink: 0,
      background: on ? "var(--line-green)" : "var(--line-strong)", transition: "background .18s", position: "relative",
    }}>
      <span style={{ display: "block", width: 21, height: 21, borderRadius: "50%", background: "#fff", transform: on ? "translateX(19px)" : "translateX(0)", transition: "transform .18s", boxShadow: "0 1px 3px rgba(0,0,0,.2)" }} />
    </button>
  );
}

Object.assign(window, { ProfileScreen });
