// ===== BIEN — メッセージ画面（求職者⇄クリニック） =====
const { useState: useStateMsg, useRef: useRefMsg, useEffect: useEffectMsg } = React;

const CONVERSATIONS = [
  { id: "c1", name: "ルミエール美容クリニック 銀座院", role: "採用担当 山田", color: "#9c5f6e", last: "下記より面談希望日時をお選びください。", time: "10:38", unread: 1, active: true },
  { id: "c2", name: "青山スキンケアクリニック", role: "人事 佐々木", color: "#7a6e9c", last: "ご応募ありがとうございます。書類を確認いたします。", time: "昨日", unread: 0 },
  { id: "c3", name: "新宿ビューティ皮膚科", role: "院長 中村", color: "#5f8a9c", last: "面談の候補日を3つお送りします。", time: "5/30", unread: 0 },
];

function MessagesScreen({ asClinic }) {
  const [active, setActive] = useStateMsg("c1");
  const [thread, setThread] = useStateMsg(THREAD);
  const [draft, setDraft] = useStateMsg("");
  const endRef = useRefMsg(null);
  const conv = CONVERSATIONS.find(c => c.id === active);

  useEffectMsg(() => { if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight; }, [thread, active]);

  const send = () => {
    if (!draft.trim()) return;
    const now = new Date();
    const t = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setThread(prev => [...prev, { from: asClinic ? "clinic" : "me", time: t, text: draft }]);
    setDraft("");
  };

  // 視点で送受信を反転
  const sentSide = asClinic ? "clinic" : "me";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 0, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 20, overflow: "hidden", height: "calc(100vh - 168px)", minHeight: 520 }}>
      {/* 会話リスト */}
      <div style={{ borderRight: "1px solid var(--line)", display: "flex", flexDirection: "column", background: "var(--surface-2)" }}>
        <div style={{ padding: "20px 20px 14px" }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "var(--ink)", fontFamily: "var(--serif)" }}>メッセージ</h2>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {CONVERSATIONS.map(c => {
            const on = c.id === active;
            return (
              <button key={c.id} onClick={() => setActive(c.id)} style={{
                width: "100%", textAlign: "left", border: "none", borderLeft: `3px solid ${on ? "var(--primary)" : "transparent"}`,
                background: on ? "var(--surface)" : "transparent", cursor: "pointer", padding: "14px 18px", display: "flex", gap: 12, alignItems: "center", fontFamily: "var(--sans)",
              }}>
                <Avatar name={asClinic ? "佐藤 美咲" : c.name} color={c.color} size={42} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--ink)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{asClinic ? "佐藤 美咲 さん" : c.name}</span>
                    <span style={{ fontSize: 11, color: "var(--muted)", flexShrink: 0 }}>{c.time}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginTop: 2 }}>{c.last}</div>
                </div>
                {c.unread > 0 && !asClinic && <span style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--primary)", color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{c.unread}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* スレッド */}
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar name={asClinic ? "佐藤 美咲" : conv.name} color={conv.color} size={40} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>{asClinic ? "佐藤 美咲 さん" : conv.name}</div>
            <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{asClinic ? "美容カウンセラーへ応募 · 未経験歓迎枠" : conv.role}</div>
          </div>
          <Button variant="ghost" size="sm" icon={asClinic ? "doc" : "user"}>{asClinic ? "応募書類" : "求人を見る"}</Button>
        </div>

        <div ref={endRef} style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 14, background: "var(--bg)" }}>
          <div style={{ textAlign: "center", fontSize: 11.5, color: "var(--muted)", margin: "0 0 4px" }}>応募が成立しました · 2026年6月1日</div>
          {thread.map((m, i) => {
            const mine = m.from === sentSide;
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: mine ? "flex-end" : "flex-start", gap: 4 }}>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 8, flexDirection: mine ? "row-reverse" : "row", maxWidth: "78%" }}>
                  {!mine && <Avatar name={m.from === "clinic" ? "山" : "佐"} color={conv.color} size={30} />}
                  <div style={{
                    background: mine ? "var(--primary)" : "var(--surface)", color: mine ? "#fff" : "var(--ink)",
                    border: mine ? "none" : "1px solid var(--line)", padding: "11px 15px", borderRadius: 16,
                    borderBottomRightRadius: mine ? 4 : 16, borderBottomLeftRadius: mine ? 16 : 4,
                    fontSize: 14.5, lineHeight: 1.65,
                  }}>{m.text}
                    {m.action === "schedule" && (
                      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                        {["6/5(金) 14:00", "6/6(土) 11:00", "6/9(火) 16:00"].map(s => (
                          <button key={s} style={{ background: "rgba(255,255,255,.16)", border: "1px solid rgba(255,255,255,.4)", color: "#fff", borderRadius: 10, padding: "9px 14px", fontSize: 13.5, cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--sans)" }}>
                            <Icon name="cal" size={15} color="#fff" />{s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <span style={{ fontSize: 10.5, color: "var(--muted)", padding: "0 4px" }}>{m.time}</span>
              </div>
            );
          })}
        </div>

        <div style={{ padding: 16, borderTop: "1px solid var(--line)", display: "flex", gap: 10, alignItems: "flex-end" }}>
          <textarea value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            rows={1} placeholder="メッセージを入力…（Enterで送信）" style={{
              flex: 1, resize: "none", border: "1px solid var(--line)", borderRadius: 14, padding: "12px 16px", fontSize: 14.5, fontFamily: "var(--sans)", color: "var(--ink)", outline: "none", background: "var(--bg)", lineHeight: 1.5, maxHeight: 120,
            }} />
          <button onClick={send} style={{ width: 46, height: 46, borderRadius: "50%", background: "var(--primary)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon name="send" size={20} color="#fff" />
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MessagesScreen });
