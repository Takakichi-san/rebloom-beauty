"use client";
import { useState, useRef } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { MatchRing } from "@/components/ui/MatchRing";
import { useAppStore } from "@/store/useAppStore";
import { STAGES } from "@/lib/data";
import type { Applicant, Stage } from "@/lib/types";

const STAGE_BY_ID = Object.fromEntries(STAGES.map(s => [s.id, s]));
const WD = ["日", "月", "火", "水", "木", "金", "土"];
const TIME_SLOTS = ["10:00","10:30","11:00","11:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00"];

function PhaseSelect({ value, onChange }: { value: Stage; onChange: (v: Stage) => void }) {
  const [open, setOpen] = useState(false);
  const s = STAGE_BY_ID[value];
  return (
    <div style={{ position: "relative", display: "inline-flex" }} onClick={e => e.stopPropagation()}>
      <button onClick={() => setOpen(o => !o)} style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1px solid color-mix(in oklab, ${s.color} 35%, var(--line))`, background: `color-mix(in oklab, ${s.color} 9%, var(--surface))`, color: s.color, borderRadius: 999, padding: "6px 26px 6px 12px", fontSize: 12.5, fontWeight: 500, letterSpacing: "0.05em", whiteSpace: "nowrap", cursor: "pointer", fontFamily: "var(--sans)", position: "relative" }}>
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
                <button key={o.id} onClick={() => { onChange(o.id); setOpen(false); }} style={{ display: "flex", alignItems: "center", gap: 9, width: "100%", textAlign: "left", border: "none", cursor: "pointer", background: on ? `color-mix(in oklab, ${o.color} 10%, transparent)` : "transparent", borderRadius: 7, padding: "9px 12px", fontSize: 12.5, fontWeight: on ? 600 : 400, color: on ? o.color : "var(--ink-2)", fontFamily: "var(--sans)" }}>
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

function DatePickerPopover({ anchorRect, onSelect, onClose }: { anchorRect: DOMRect; onSelect: (v: string) => void; onClose: () => void }) {
  const today = new Date(2026, 5, 3);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const y = view.getFullYear(), mo = view.getMonth();
  const first = new Date(y, mo, 1).getDay();
  const days = new Date(y, mo + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  const isPast = (d: number) => new Date(y, mo, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const canPrev = !(y === today.getFullYear() && mo === today.getMonth());
  const W = 290, H = 410;
  let left = anchorRect.left, top = anchorRect.bottom + 8;
  if (left + W > window.innerWidth - 12) left = window.innerWidth - W - 12;
  if (top + H > window.innerHeight - 12) top = Math.max(12, anchorRect.top - H - 8);
  const confirm = () => {
    if (day == null || !time) return;
    const d = new Date(y, mo, day);
    onSelect(`${d.getMonth()+1}/${d.getDate()}（${WD[d.getDay()]}）${time}`);
  };
  return (
    <>
      <div onClick={e => { e.stopPropagation(); onClose(); }} style={{ position: "fixed", inset: 0, zIndex: 80 }} />
      <div onClick={e => e.stopPropagation()} style={{ position: "fixed", left, top, width: W, zIndex: 81, background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 14, boxShadow: "0 24px 60px -24px rgba(60,30,40,.45)", padding: 18, fontFamily: "var(--sans)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <button disabled={!canPrev} onClick={() => setView(new Date(y, mo - 1, 1))} style={{ width: 28, height: 28, borderRadius: 7, border: "1px solid var(--line)", background: "var(--surface)", cursor: canPrev ? "pointer" : "default", fontSize: 16, color: "var(--ink-2)", display: "flex", alignItems: "center", justifyContent: "center", opacity: canPrev ? 1 : 0.3 }}>‹</button>
          <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--display)", letterSpacing: "0.06em" }}>{y}年 {mo + 1}月</span>
          <button onClick={() => setView(new Date(y, mo + 1, 1))} style={{ width: 28, height: 28, borderRadius: 7, border: "1px solid var(--line)", background: "var(--surface)", cursor: "pointer", fontSize: 16, color: "var(--ink-2)", display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2, marginBottom: 4 }}>
          {WD.map((w, i) => <span key={w} style={{ textAlign: "center", fontSize: 10.5, color: i === 0 ? "#c2705a" : i === 6 ? "#5f8a9c" : "var(--muted)", padding: "4px 0" }}>{w}</span>)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 2 }}>
          {cells.map((d, i) => {
            if (d == null) return <span key={i} />;
            const past = isPast(d), on = day === d;
            return <button key={i} disabled={past} onClick={() => setDay(d)} style={{ aspectRatio: "1", border: "none", borderRadius: 8, cursor: past ? "default" : "pointer", fontSize: 12.5, fontFamily: "var(--sans)", background: on ? "var(--primary)" : "transparent", color: past ? "color-mix(in oklab, var(--muted) 50%, transparent)" : on ? "#fff" : "var(--ink)", fontWeight: on ? 600 : 400 }}>{d}</button>;
          })}
        </div>
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
          <div style={{ fontSize: 10.5, fontWeight: 500, color: "var(--muted)", marginBottom: 9, display: "flex", alignItems: "center", gap: 6 }}><Icon name="clock" size={12} color="var(--muted)" />時間を選択</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 5, maxHeight: 96, overflowY: "auto" }}>
            {TIME_SLOTS.map(ts => {
              const on = time === ts;
              return <button key={ts} onClick={() => setTime(ts)} style={{ border: `1px solid ${on ? "var(--primary)" : "var(--line)"}`, background: on ? "var(--primary-soft)" : "transparent", color: on ? "var(--primary-deep)" : "var(--ink-2)", borderRadius: 6, padding: "7px 0", fontSize: 11.5, cursor: "pointer", fontFamily: "var(--mono)", fontWeight: on ? 600 : 400 }}>{ts}</button>;
            })}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16 }}>
          <button onClick={onClose} style={{ marginLeft: "auto", background: "transparent", border: "1px solid var(--line-strong)", borderRadius: 6, padding: "8px 16px", fontSize: 12.5, color: "var(--ink-2)", cursor: "pointer", fontFamily: "var(--sans)" }}>キャンセル</button>
          <button disabled={day == null || !time} onClick={confirm} style={{ background: (day != null && time) ? "var(--primary)" : "var(--line-strong)", color: "#fff", border: "none", borderRadius: 6, padding: "8px 18px", fontSize: 12.5, fontWeight: 500, cursor: (day != null && time) ? "pointer" : "default", fontFamily: "var(--sans)" }}>確定</button>
        </div>
      </div>
    </>
  );
}

function InterviewCell({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const [open, setOpen] = useState(false);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={btnRef} onClick={e => { e.stopPropagation(); if (btnRef.current) setRect(btnRef.current.getBoundingClientRect()); setOpen(true); }} style={{ display: "inline-flex", alignItems: "center", gap: 7, border: `1px solid ${value ? "color-mix(in oklab, var(--primary) 28%, var(--line))" : "transparent"}`, background: value ? "color-mix(in oklab, var(--primary) 6%, transparent)" : "transparent", cursor: "pointer", borderRadius: 999, padding: "6px 13px", fontSize: 12.5, fontFamily: "var(--sans)", color: value ? "var(--ink)" : "var(--muted)", whiteSpace: "nowrap" }}>
        <Icon name="cal" size={14} color={value ? "var(--primary)" : "var(--muted)"} />
        {value || "日程を設定"}
      </button>
      {open && rect && <DatePickerPopover anchorRect={rect} onSelect={v => { onChange(v); setOpen(false); }} onClose={() => setOpen(false)} />}
    </>
  );
}

function ApplicantDrawer({ a, onClose }: { a: Applicant; onClose: () => void }) {
  const { setApplicants, applicants, setTab } = useAppStore();
  const move = (dir: number) => {
    const order = STAGES.map(s => s.id);
    setApplicants(applicants.map(ap => {
      if (ap.id !== a.id) return ap;
      const i = order.indexOf(ap.stage);
      const ni = Math.max(0, Math.min(order.length - 1, i + dir));
      return { ...ap, stage: order[ni] };
    }));
    onClose();
  };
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
          {[["応募者サマリー", a.summary], ["マッチ理由", null]].map(([title]) => (
            <div key={title as string} style={{ marginBottom: 22 }}>
              <h3 style={{ margin: "0 0 11px", fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>{title}</h3>
              {title === "応募者サマリー" && <p style={{ margin: 0, lineHeight: 1.85, color: "var(--ink-2)", fontSize: 14.5 }}>{a.summary}</p>}
              {title === "マッチ理由" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {["希望職種が求人と一致", "接客・販売の経験あり", "通勤エリアが適合"].map(r => (
                    <div key={r} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: "var(--ink-2)" }}>
                      <span style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Icon name="check" size={12} color="var(--primary-deep)" stroke={2.4} /></span>{r}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div style={{ marginBottom: 22 }}>
            <h3 style={{ margin: "0 0 11px", fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>提出書類</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["履歴書.pdf", "職務経歴書.pdf"].map(d => (
                <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, border: "1px solid var(--line)", borderRadius: 10, padding: "11px 14px" }}>
                  <Icon name="doc" size={18} color="var(--primary)" />
                  <span style={{ fontSize: 14, color: "var(--ink)", flex: 1 }}>{d}</span>
                  <span style={{ fontSize: 12.5, color: "var(--primary)", fontWeight: 600, cursor: "pointer" }}>表示</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ position: "sticky", bottom: 0, background: "var(--surface)", borderTop: "1px solid var(--line)", padding: 18, display: "flex", gap: 10 }}>
          <Button variant="ghost" size="md" onClick={() => move(-1)}>見送り</Button>
          <Button variant="soft" size="md" icon="chat" onClick={() => setTab("messages")}>メッセージ</Button>
          <Button size="md" icon="arrow" full onClick={() => move(1)}>選考を進める</Button>
        </div>
      </div>
    </div>
  );
}

export function ApplicantsScreen() {
  const { applicants, setApplicants, setTab } = useAppStore();
  const [detail, setDetail] = useState<Applicant | null>(null);
  const [view, setView] = useState<"list" | "board">("list");

  const setStage = (id: string, stage: Stage) => setApplicants(applicants.map(a => a.id === id ? { ...a, stage } : a));
  const setInterview = (id: string, interview: string | null) => setApplicants(applicants.map(a => a.id === id ? { ...a, interview } : a));

  const cols = "minmax(200px,1.4fr) minmax(110px,0.8fr) minmax(150px,1fr) minmax(170px,1fr) 64px";

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 4 }}>
        <h1 style={{ margin: 0, fontSize: 25, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em" }}>応募者管理</h1>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2 }}>
            {(["list", "board"] as const).map(v => (
              <button key={v} onClick={() => setView(v)} style={{ border: "none", cursor: "pointer", padding: "7px 16px", borderRadius: 999, fontSize: 12.5, fontWeight: 500, fontFamily: "var(--sans)", background: view === v ? "var(--surface)" : "transparent", color: view === v ? "var(--ink)" : "var(--muted)", boxShadow: view === v ? "0 1px 4px rgba(40,20,30,.12)" : "none" }}>
                {v === "list" ? "リスト" : "ボード"}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="sm" icon="filter">絞り込み</Button>
          <Button size="sm" icon="plus" onClick={() => setTab("postings")}>求人票を作成</Button>
        </div>
      </div>
      <p style={{ margin: "6px 0 22px", fontSize: 14, color: "var(--muted)" }}>美容カウンセラー（受付・施術カウンセリング）への応募 · <b style={{ color: "var(--ink)" }}>{applicants.length}名</b></p>

      {view === "list" ? (
        <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: cols, gap: 16, padding: "14px 24px", borderBottom: "1px solid var(--line)", background: "var(--surface-2)" }}>
            {["名前", "ポジション", "フェーズ", "次回面接日", "適性"].map(h => (
              <span key={h} style={{ fontSize: 11.5, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em" }}>{h}</span>
            ))}
          </div>
          {applicants.map((a, i) => (
            <div key={a.id} onClick={() => setDetail(a)} style={{ display: "grid", gridTemplateColumns: cols, gap: 16, padding: "16px 24px", alignItems: "center", cursor: "pointer", borderBottom: i < applicants.length - 1 ? "1px solid var(--line)" : "none", transition: "background .12s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--surface-2)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <Avatar name={a.name} color={a.avatar} size={38} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 500, color: "var(--ink)", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 7 }}>
                    {a.name}
                    {a.inexperienced && <span style={{ fontSize: 10, color: "var(--primary-deep)", border: "1px solid color-mix(in oklab, var(--primary) 40%, transparent)", borderRadius: 999, padding: "1px 7px" }}>未経験</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.age}歳 · {a.applied}応募</div>
                </div>
              </div>
              <span style={{ fontSize: 13.5, color: "var(--ink-2)" }}>{a.role}</span>
              <div onClick={e => e.stopPropagation()}><PhaseSelect value={a.stage} onChange={v => setStage(a.id, v)} /></div>
              <div onClick={e => e.stopPropagation()}><InterviewCell value={a.interview} onChange={v => setInterview(a.id, v)} /></div>
              <div style={{ justifySelf: "end" }}><MatchRing value={a.match} size={38} /></div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {STAGES.map(stage => {
            const list = applicants.filter(a => a.stage === stage.id);
            return (
              <div key={stage.id} style={{ background: "var(--surface-2)", borderRadius: 16, padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <span style={{ width: 9, height: 9, borderRadius: "50%", background: stage.color }} />
                  <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ink)" }}>{stage.label}</span>
                  <span style={{ fontSize: 12.5, color: "var(--muted)", background: "var(--surface)", borderRadius: 999, padding: "1px 9px", marginLeft: "auto" }}>{list.length}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 60 }}>
                  {list.map(a => (
                    <div key={a.id} onClick={() => setDetail(a)} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 18, cursor: "pointer" }}
                      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 10px 26px -18px rgba(60,30,40,.45)"; e.currentTarget.style.borderColor = "color-mix(in oklab, var(--primary) 30%, var(--line))"; }}
                      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--line)"; }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <Avatar name={a.name} color={a.avatar} size={42} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            <span style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", whiteSpace: "nowrap" }}>{a.name}</span>
                            <span style={{ fontSize: 12.5, color: "var(--muted)", whiteSpace: "nowrap" }}>{a.age}歳</span>
                          </div>
                          <div style={{ fontSize: 12.5, color: "var(--ink-2)", marginTop: 3, lineHeight: 1.5, overflow: "hidden", textOverflow: "ellipsis", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const }}>{a.headline}</div>
                        </div>
                        <MatchRing value={a.match} size={40} />
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
                        {a.inexperienced && <Tag tone="new">未経験</Tag>}
                        <Tag>{a.role}</Tag>
                        <span style={{ marginLeft: "auto", fontSize: 11.5, color: "var(--muted)" }}>{a.applied}応募</span>
                      </div>
                      <div onClick={e => e.stopPropagation()} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--line)", flexWrap: "wrap" }}>
                        <PhaseSelect value={a.stage} onChange={v => setStage(a.id, v)} />
                        <div style={{ marginLeft: "auto" }}><InterviewCell value={a.interview} onChange={v => setInterview(a.id, v)} /></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {detail && <ApplicantDrawer a={detail} onClose={() => setDetail(null)} />}
    </div>
  );
}
