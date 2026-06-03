"use client";
import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "./AdminOverview";
import { ADMIN_MODERATION, type AdminModerationItem } from "@/lib/admin-data";

export function AdminModeration() {
  const [items, setItems] = useState<AdminModerationItem[]>(ADMIN_MODERATION);
  const act = (id: string) => setItems(prev => prev.filter(x => x.id !== id));

  return (
    <div>
      <SectionHead title="求人審査" sub="公開前の法令チェック" />
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: "16px 20px", marginBottom: 20 }}>
        <Icon name="doc" size={18} color="var(--primary-deep)" />
        <p style={{ margin: 0, fontSize: 12.5, color: "var(--ink-2)", lineHeight: 1.9, letterSpacing: "0.04em" }}>
          クリニックが公開申請した求人を、職業安定法の法定明示事項に沿って確認します。<span style={{ color: "var(--ink)" }}>要確認</span>の求人は不足項目をクリニックに差し戻せます。
        </p>
      </div>

      {items.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
          <div style={{ width: 48, height: 48, margin: "0 auto 14px", borderRadius: "50%", background: "color-mix(in oklab, var(--note-teal) 12%, transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="check" size={22} color="var(--note-teal)" stroke={2.2} />
          </div>
          <div style={{ fontSize: 14, letterSpacing: "0.04em" }}>審査待ちの求人はありません</div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map(m => {
          const ok = m.flags.length === 0;
          return (
            <div key={m.id} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", padding: 22 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                <Avatar name={m.clinic} color={m.color} size={42} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    {ok
                      ? <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 500, color: "var(--note-teal)", letterSpacing: "0.06em" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--note-teal)" }} />法定項目クリア</span>
                      : <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 500, color: "#c2705a", letterSpacing: "0.06em" }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: "#c2705a" }} />要確認 · 不足 {m.missing} 件</span>}
                    <span style={{ fontSize: 11.5, color: "var(--muted)" }}>{m.submitted} 申請</span>
                  </div>
                  <h3 style={{ margin: "0 0 5px", fontSize: 16.5, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.04em" }}>{m.title}</h3>
                  <div style={{ fontSize: 12.5, color: "var(--muted)" }}>{m.clinic} · {m.role}</div>
                </div>
              </div>
              {!ok && (
                <div style={{ marginTop: 14, padding: "14px 16px", background: "color-mix(in oklab, #c2705a 6%, var(--surface))", border: "1px solid color-mix(in oklab, #c2705a 22%, var(--line))", borderRadius: 11 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: "#b5651d", letterSpacing: "0.08em", marginBottom: 9 }}>法定明示事項の不足</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {m.flags.map((f, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13, color: "var(--ink-2)" }}>
                        <Icon name="bell" size={13} color="#c2705a" />{f}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div style={{ display: "flex", gap: 10, marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--line)" }}>
                <Button variant="ghost" size="sm" icon="doc">内容を確認</Button>
                {ok
                  ? <Button size="sm" icon="check" onClick={() => act(m.id)}>承認して公開</Button>
                  : <><Button variant="soft" size="sm" icon="chat" onClick={() => act(m.id)}>差し戻す</Button><Button size="sm" icon="check" onClick={() => act(m.id)}>修正後に承認</Button></>}
                <span style={{ marginLeft: "auto", alignSelf: "center", fontSize: 11.5, color: "var(--muted)" }}>担当：運営 太郎</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
