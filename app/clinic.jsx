// ===== BIEN — クリニック側：応募者管理（書類選考） =====
const { useState: useStateCl } = React;

const STAGES = [
  { id: "new", label: "新規応募", color: "#9c5f6e" },
  { id: "review", label: "書類選考中", color: "#7a6e9c" },
  { id: "passed", label: "書類通過・面談へ", color: "#3f7a5e" },
];

function ApplicantCard({ a, onOpen, onMove, onStage, onInterview }) {
  return (
    <div onClick={() => onOpen(a)} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 18, cursor: "pointer", transition: "box-shadow .15s, border-color .15s" }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 10px 26px -18px rgba(60,30,40,.45)"; e.currentTarget.style.borderColor = "color-mix(in oklab, var(--primary) 30%, var(--line))"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--line)"; }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <Avatar name={a.name} color={a.avatar} size={42} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <span style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", whiteSpace: "nowrap" }}>{a.name}</span>
            <span style={{ fontSize: 12.5, color: "var(--muted)", whiteSpace: "nowrap" }}>{a.age}歳</span>
          </div>
          <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 3, lineHeight: 1.5, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{a.headline}</div>
        </div>
        <MatchRing value={a.match} size={40} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
        {a.inexperienced && <Tag tone="new">未経験</Tag>}
        <Tag>{a.role}</Tag>
        <span style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--muted)" }}>{a.applied}応募</span>
      </div>
      <div onClick={e => e.stopPropagation()} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--line)", flexWrap: "wrap", cursor: "default" }}>
        <PhaseSelect value={a.stage} onChange={v => onStage && onStage(a.id, v)} />
        <div style={{ marginLeft: "auto" }}><InterviewCell value={a.interview} onChange={v => onInterview && onInterview(a.id, v)} /></div>
      </div>
    </div>
  );
}

function ApplicantsScreen({ onMessage, onCreate }) {
  const [items, setItems] = useStateCl(APPLICANTS);
  const [detail, setDetail] = useStateCl(null);
  const [view, setView] = useStateCl("list"); // list | board

  const move = (id, dir) => {
    setItems(prev => prev.map(a => {
      if (a.id !== id) return a;
      const order = STAGES.map(s => s.id);
      const i = order.indexOf(a.stage);
      const ni = Math.max(0, Math.min(order.length - 1, i + dir));
      return { ...a, stage: order[ni] };
    }));
  };
  const setStage = (id, stage) => setItems(prev => prev.map(a => a.id === id ? { ...a, stage } : a));
  const setInterview = (id, interview) => setItems(prev => prev.map(a => a.id === id ? { ...a, interview } : a));

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 4 }}>
        <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>応募者管理</h1>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <ViewToggle view={view} setView={setView} />
          <Button variant="ghost" size="sm" icon="filter">絞り込み</Button>
          <Button size="sm" icon="plus" onClick={onCreate}>求人票を作成</Button>
        </div>
      </div>
      <p style={{ margin: "6px 0 22px", fontSize: 14, color: "var(--muted)" }}>
        美容カウンセラー（受付・施術カウンセリング）への応募 · <b style={{ color: "var(--ink)" }}>{items.length}名</b>
      </p>

      {view === "list"
        ? <ApplicantTable items={items} onOpen={setDetail} onStage={setStage} onInterview={setInterview} />
        : <ApplicantBoard items={items} onOpen={setDetail} onMove={move} onStage={setStage} onInterview={setInterview} />}

      {detail && <ApplicantDrawer a={detail} onClose={() => setDetail(null)} onMove={move} onMessage={onMessage} />}
    </div>
  );
}

function ViewToggle({ view, setView }) {
  return (
    <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2 }}>
      {[["list", "リスト"], ["board", "ボード"]].map(([v, l]) => (
        <button key={v} onClick={() => setView(v)} style={{
          border: "none", cursor: "pointer", padding: "7px 16px", borderRadius: 999, fontSize: 12.5, fontWeight: 500, fontFamily: "var(--sans)", letterSpacing: "0.08em", whiteSpace: "nowrap",
          background: view === v ? "var(--surface)" : "transparent", color: view === v ? "var(--ink)" : "var(--muted)",
          boxShadow: view === v ? "0 1px 4px rgba(40,20,30,.12)" : "none",
        }}>{l}</button>
      ))}
    </div>
  );
}

const STAGE_BY_ID = STAGES.reduce((o, s) => { o[s.id] = s; return o; }, {});

function PhaseSelect({ value, onChange }) {
  const [open, setOpen] = useStateCl(false);
  const s = STAGE_BY_ID[value];
  return (
    <div style={{ position: "relative", display: "inline-flex" }} onClick={e => e.stopPropagation()}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid color-mix(in oklab, ${s.color} 35%, var(--line))`,
        background: `color-mix(in oklab, ${s.color} 9%, var(--surface))`, color: s.color, borderRadius: 999,
        padding: "6px 26px 6px 12px", fontSize: 12.5, fontWeight: 500, letterSpacing: "0.05em", whiteSpace: "nowrap", cursor: "pointer",
        fontFamily: "var(--sans)", position: "relative",
      }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color }} />{s.label}
        <span style={{ position: "absolute", right: 11, top: "50%", transform: "translateY(-50%)", color: s.color, fontSize: 10 }}>▾</span>
      </button>
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 30 }} />
          <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 31, background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 10, boxShadow: "0 16px 36px -18px rgba(60,30,40,.4)", padding: 5, minWidth: 160 }}>
            {STAGES.map(o => {
              const on = o.id === value;
              return (
                <button key={o.id} onClick={() => { onChange(o.id); setOpen(false); }} style={{
                  display: "flex", alignItems: "center", gap: 9, width: "100%", textAlign: "left", border: "none", cursor: "pointer",
                  background: on ? `color-mix(in oklab, ${o.color} 10%, transparent)` : "transparent", borderRadius: 7, padding: "9px 12px",
                  fontSize: 12.5, fontWeight: on ? 600 : 400, color: on ? o.color : "var(--ink-2)", fontFamily: "var(--sans)", letterSpacing: "0.04em",
                }}
                  onMouseEnter={e => { if (!on) e.currentTarget.style.background = "var(--surface-2)"; }}
                  onMouseLeave={e => { if (!on) e.currentTarget.style.background = "transparent"; }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: o.color, flexShrink: 0 }} />{o.label}
                  {on && <span style={{ marginLeft: "auto" }}><Icon name="check" size={13} color={o.color} stroke={2.4} /></span>}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

const WD = ["日", "月", "火", "水", "木", "金", "土"];
const TIME_SLOTS = ["10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"];

function fmtInterview(d, time) {
  return `${d.getMonth() + 1}/${d.getDate()}（${WD[d.getDay()]}）${time}`;
}

function DatePickerPopover({ anchorRect, initial, onSelect, onClear, onClose }) {
  const today = new Date(2026, 5, 3); // プロトタイプ基準日
  const [view, setView] = useStateCl(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [day, setDay] = useStateCl(null);
  const [time, setTime] = useStateCl(initial && initial.time ? initial.time : null);

  const y = view.getFullYear(), mo = view.getMonth();
  const first = new Date(y, mo, 1).getDay();
  const days = new Date(y, mo + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);

  const isPast = (d) => new Date(y, mo, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const canPrev = !(y === today.getFullYear() && mo === today.getMonth());

  // 画面内に収める位置計算
  const W = 290, H = 410;
  let left = anchorRect.left;
  let top = anchorRect.bottom + 8;
  if (left + W > window.innerWidth - 12) left = window.innerWidth - W - 12;
  if (top + H > window.innerHeight - 12) top = Math.max(12, anchorRect.top - H - 8);

  const confirm = () => {
    if (day == null || !time) return;
    onSelect(fmtInterview(new Date(y, mo, day), time));
  };

  return (
    <>
      <div onClick={e => { e.stopPropagation(); onClose(); }} style={{ position: "fixed", inset: 0, zIndex: 80 }} />
      <div onClick={e => e.stopPropagation()} style={{
        position: "fixed", left, top, width: W, zIndex: 81, background: "var(--surface)", border: "1px solid var(--line-strong)",
        borderRadius: 14, boxShadow: "0 24px 60px -24px rgba(60,30,40,.45)", padding: 18, fontFamily: "var(--sans)",
      }}>
        {/* 月ナビ */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <button disabled={!canPrev} onClick={() => setView(new Date(y, mo - 1, 1))} style={{ ...navBtnJS, opacity: canPrev ? 1 : 0.3, cursor: canPrev ? "pointer" : "default" }}>‹</button>
          <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--display)", letterSpacing: "0.06em" }}>{y}年 {mo + 1}月</span>
          <button onClick={() => setView(new Date(y, mo + 1, 1))} style={navBtnJS}>›</button>
        </div>
        {/* 曜日 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 4 }}>
          {WD.map((w, i) => <span key={w} style={{ textAlign: "center", fontSize: 10.5, color: i === 0 ? "#c2705a" : i === 6 ? "#5f8a9c" : "var(--muted)", padding: "4px 0", letterSpacing: "0.04em" }}>{w}</span>)}
        </div>
        {/* 日付 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
          {cells.map((d, i) => {
            if (d == null) return <span key={i} />;
            const past = isPast(d);
            const on = day === d;
            return (
              <button key={i} disabled={past} onClick={() => setDay(d)} style={{
                aspectRatio: "1", border: "none", borderRadius: 8, cursor: past ? "default" : "pointer", fontSize: 12.5, fontFamily: "var(--sans)",
                background: on ? "var(--primary)" : "transparent", color: past ? "color-mix(in oklab, var(--muted) 50%, transparent)" : on ? "#fff" : "var(--ink)",
                fontWeight: on ? 600 : 400, transition: "background .12s",
              }}
                onMouseEnter={e => { if (!past && !on) e.currentTarget.style.background = "var(--surface-2)"; }}
                onMouseLeave={e => { if (!on) e.currentTarget.style.background = "transparent"; }}>{d}</button>
            );
          })}
        </div>
        {/* 時間 */}
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
          <div style={{ fontSize: 10.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em", marginBottom: 9, display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="clock" size={12} color="var(--muted)" />時間を選択
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 5, maxHeight: 96, overflowY: "auto" }}>
            {TIME_SLOTS.map(ts => {
              const on = time === ts;
              return (
                <button key={ts} onClick={() => setTime(ts)} style={{
                  border: `1px solid ${on ? "var(--primary)" : "var(--line)"}`, background: on ? "var(--primary-soft)" : "transparent",
                  color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 6, padding: "7px 0", fontSize: 11.5, cursor: "pointer",
                  fontFamily: "var(--mono)", fontWeight: on ? 600 : 400, letterSpacing: "0.02em",
                }}>{ts}</button>
              );
            })}
          </div>
        </div>
        {/* アクション */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
          {initial && <button onClick={() => onClear()} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--muted)", fontSize: 12, letterSpacing: "0.05em", fontFamily: "var(--sans)" }}>クリア</button>}
          <button onClick={() => onClose()} style={{ marginLeft: "auto", background: "transparent", border: "1px solid var(--line-strong)", borderRadius: 6, padding: "8px 16px", fontSize: 12.5, color: "var(--ink-2)", cursor: "pointer", fontFamily: "var(--sans)", letterSpacing: "0.06em" }}>キャンセル</button>
          <button disabled={day == null || !time} onClick={confirm} style={{
            background: (day != null && time) ? "var(--primary)" : "var(--line-strong)", color: "#fff", border: "none", borderRadius: 6,
            padding: "8px 18px", fontSize: 12.5, fontWeight: 500, cursor: (day != null && time) ? "pointer" : "default", fontFamily: "var(--sans)", letterSpacing: "0.08em",
          }}>確定</button>
        </div>
      </div>
    </>
  );
}
const navBtnJS = { width: 28, height: 28, borderRadius: 7, border: "1px solid var(--line)", background: "var(--surface)", cursor: "pointer", fontSize: 16, color: "var(--ink-2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--sans)" };

function parseInterview(value) {
  if (!value) return null;
  const m = value.match(/(\d{1,2}:\d{2})/);
  return { time: m ? m[1] : null };
}

function InterviewCell({ value, onChange }) {
  const [open, setOpen] = useStateCl(false);
  const [rect, setRect] = useStateCl(null);
  const btnRef = React.useRef(null);

  const openPicker = (e) => {
    e.stopPropagation();
    if (btnRef.current) setRect(btnRef.current.getBoundingClientRect());
    setOpen(true);
  };

  return (
    <>
      <button ref={btnRef} onClick={openPicker} style={{
        display: "inline-flex", alignItems: "center", gap: 7, border: `1px solid ${value ? "color-mix(in oklab, var(--primary) 28%, var(--line))" : "transparent"}`,
        background: value ? "color-mix(in oklab, var(--primary) 6%, transparent)" : "transparent", cursor: "pointer",
        borderRadius: 999, padding: "6px 13px", fontSize: 12.5, fontFamily: "var(--sans)", letterSpacing: "0.04em",
        color: value ? "var(--ink)" : "var(--muted)", whiteSpace: "nowrap",
      }}
        onMouseEnter={e => { if (!value) e.currentTarget.style.borderColor = "var(--line-strong)"; }}
        onMouseLeave={e => { if (!value) e.currentTarget.style.borderColor = "transparent"; }}>
        <Icon name="cal" size={14} color={value ? "var(--primary)" : "var(--muted)"} />
        {value || "日程を設定"}
      </button>
      {open && rect && (
        <DatePickerPopover
          anchorRect={rect}
          initial={value ? parseInterview(value) : null}
          onSelect={(v) => { onChange(v); setOpen(false); }}
          onClear={() => { onChange(null); setOpen(false); }}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function ApplicantTable({ items, onOpen, onStage, onInterview }) {
  const cols = "minmax(200px,1.4fr) minmax(110px,0.8fr) minmax(150px,1fr) minmax(170px,1fr) 64px";
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", overflow: "hidden" }}>
      {/* ヘッダー */}
      <div style={{ display: "grid", gridTemplateColumns: cols, gap: 16, padding: "14px 24px", borderBottom: "1px solid var(--line)", background: "var(--surface-2)" }}>
        {["名前", "ポジション", "フェーズ", "次回面接日", "適性"].map(h => (
          <span key={h} style={{ fontSize: 11.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em" }}>{h}</span>
        ))}
      </div>
      {items.map((a, i) => (
        <div key={a.id} onClick={() => onOpen(a)} style={{
          display: "grid", gridTemplateColumns: cols, gap: 16, padding: "16px 24px", alignItems: "center", cursor: "pointer",
          borderBottom: i < items.length - 1 ? "1px solid var(--line)" : "none", transition: "background .12s",
        }}
          onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
          {/* 名前 */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
            <Avatar name={a.name} color={a.avatar} size={38} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink)", whiteSpace: "nowrap", letterSpacing: "0.03em", display: "flex", alignItems: "center", gap: 7 }}>
                {a.name}
                {a.inexperienced && <span style={{ fontSize: 10, color: "var(--primary-deep)", border: "1px solid color-mix(in oklab, var(--primary) 40%, transparent)", borderRadius: 999, padding: "1px 7px", letterSpacing: "0.06em" }}>未経験</span>}
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.age}歳 · {a.applied}応募</div>
            </div>
          </div>
          {/* ポジション */}
          <span style={{ fontSize: 13.5, color: "var(--ink-2)", letterSpacing: "0.04em" }}>{a.role}</span>
          {/* フェーズ */}
          <div><PhaseSelect value={a.stage} onChange={v => onStage(a.id, v)} /></div>
          {/* 次回面接日 */}
          <div><InterviewCell value={a.interview} onChange={v => onInterview(a.id, v)} /></div>
          {/* 適性 */}
          <div style={{ justifySelf: "end" }}><MatchRing value={a.match} size={38} /></div>
        </div>
      ))}
    </div>
  );
}

function ApplicantBoard({ items, onOpen, onMove, onStage, onInterview }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
      {STAGES.map(stage => {
        const list = items.filter(a => a.stage === stage.id);
        return (
          <div key={stage.id} style={{ background: "var(--surface-2)", borderRadius: 16, padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, padding: "2px 4px" }}>
              <span style={{ width: 9, height: 9, borderRadius: "50%", background: stage.color }} />
              <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", letterSpacing: "0.04em" }}>{stage.label}</span>
              <span style={{ fontSize: 12.5, color: "var(--muted)", background: "var(--surface)", borderRadius: 999, padding: "1px 9px", marginLeft: "auto" }}>{list.length}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 60 }}>
              {list.map(a => <ApplicantCard key={a.id} a={a} onOpen={onOpen} onMove={onMove} onStage={onStage} onInterview={onInterview} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ApplicantDrawer({ a, onClose, onMove, onMessage }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(40,25,30,.34)", backdropFilter: "blur(2px)", zIndex: 50, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: 460, maxWidth: "92vw", height: "100%", background: "var(--surface)", overflowY: "auto", boxShadow: "-20px 0 50px -20px rgba(40,20,30,.4)", animation: "slideIn .25s ease" }}>
        <div style={{ padding: "24px 26px", borderBottom: "1px solid var(--line)", position: "sticky", top: 0, background: "var(--surface)", zIndex: 1 }}>
          <button onClick={onClose} style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 13, padding: 0, marginBottom: 16, fontFamily: "var(--sans)" }}>✕ 閉じる</button>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <Avatar name={a.name} color={a.avatar} size={64} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 21, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--serif)" }}>{a.name}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 2 }}>{a.age}歳 · {a.applied}応募</div>
              <div style={{ marginTop: 8, display: "flex", gap: 6 }}>{a.inexperienced && <Tag tone="new">未経験歓迎枠</Tag>}<Tag>{a.role}志望</Tag></div>
            </div>
            <MatchRing value={a.match} size={52} />
          </div>
        </div>

        <div style={{ padding: "22px 26px" }}>
          <DrawerSection title="応募者サマリー"><p style={{ margin: 0, lineHeight: 1.85, color: "var(--ink-2)", fontSize: 14.5 }}>{a.summary}</p></DrawerSection>
          <DrawerSection title="提出書類">
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["履歴書.pdf", "職務経歴書.pdf"].map(d => (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid var(--line)", borderRadius: 10, padding: "11px 14px" }}>
                  <Icon name="doc" size={18} color="var(--primary)" />
                  <span style={{ fontSize: 14, color: "var(--ink)", flex: 1 }}>{d}</span>
                  <span style={{ fontSize: 12.5, color: "var(--primary)", fontWeight: 600, cursor: "pointer" }}>表示</span>
                </div>
              ))}
            </div>
          </DrawerSection>
          <DrawerSection title="マッチ理由">
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {["希望職種が求人と一致", "接客・販売の経験あり", "通勤エリアが適合"].map(r => (
                <div key={r} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: "var(--ink-2)" }}>
                  <span style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="check" size={12} color="var(--primary-deep)" stroke={2.4} /></span>{r}
                </div>
              ))}
            </div>
          </DrawerSection>
        </div>

        <div style={{ position: "sticky", bottom: 0, background: "var(--surface)", borderTop: "1px solid var(--line)", padding: 18, display: "flex", gap: 10 }}>
          <Button variant="ghost" size="md" onClick={() => { onMove(a.id, -1); }}>見送り</Button>
          <Button variant="soft" size="md" icon="chat" onClick={onMessage}>メッセージ</Button>
          <Button size="md" icon="arrow" full onClick={() => { onMove(a.id, 1); onClose(); }}>選考を進める</Button>
        </div>
      </div>
    </div>
  );
}

function DrawerSection({ title, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <h3 style={{ margin: "0 0 11px", fontSize: 13, fontWeight: 700, color: "var(--muted)", letterSpacing: "0.04em" }}>{title}</h3>
      {children}
    </div>
  );
}

Object.assign(window, { ApplicantsScreen });
