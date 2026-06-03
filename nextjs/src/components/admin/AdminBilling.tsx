"use client";
import { SectionHead } from "./AdminOverview";
import { ADMIN_INVOICES } from "@/lib/admin-data";

const INVOICE_TONE: Record<string, string> = {
  "支払済": "var(--note-teal)",
  "請求中": "var(--primary)",
  "未回収": "#c2705a",
};

function BillCard({ label, value, tone, alert }: { label: string; value: string; tone: string; alert?: boolean }) {
  return (
    <div style={{ background: "var(--surface)", border: `1px solid ${alert ? `color-mix(in oklab, ${tone} 30%, var(--line))` : "var(--line)"}`, borderRadius: "var(--card-radius)", padding: "18px 22px" }}>
      <div style={{ fontSize: 11.5, color: "var(--muted)", letterSpacing: "0.08em", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: tone }} />{label}
      </div>
      <div style={{ fontSize: 26, fontWeight: 600, color: alert ? tone : "var(--ink)", fontFamily: "var(--display)", lineHeight: 1 }}>{value}</div>
    </div>
  );
}

export function AdminBilling() {
  const paid = ADMIN_INVOICES.filter(i => i.status === "支払済").reduce((s, i) => s + i.amount, 0);
  const pending = ADMIN_INVOICES.filter(i => i.status === "請求中").reduce((s, i) => s + i.amount, 0);
  const overdue = ADMIN_INVOICES.filter(i => i.status === "未回収").reduce((s, i) => s + i.amount, 0);
  const cols = "minmax(200px,1.6fr) 110px 120px 120px 110px";

  return (
    <div>
      <SectionHead title="売上・請求" sub="2026年6月" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }}>
        <BillCard label="回収済み" value={`¥${paid * 10}万`} tone="var(--note-teal)" />
        <BillCard label="請求中" value={`¥${pending * 10}万`} tone="var(--primary)" />
        <BillCard label="未回収" value={`¥${overdue * 10}万`} tone="#c2705a" alert />
      </div>
      <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)", overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, gap: 14, padding: "13px 22px", borderBottom: "1px solid var(--line)", background: "var(--surface-2)" }}>
          {["クライアント", "金額", "発行日", "支払期日", "ステータス"].map((h, i) => (
            <span key={i} style={{ fontSize: 11, fontWeight: 500, color: "var(--muted)", letterSpacing: "0.1em" }}>{h}</span>
          ))}
        </div>
        {ADMIN_INVOICES.map((iv, i) => (
          <div key={iv.id} style={{ display: "grid", gridTemplateColumns: cols, gap: 14, padding: "15px 22px", alignItems: "center", borderBottom: i < ADMIN_INVOICES.length - 1 ? "1px solid var(--line)" : "none" }}>
            <span style={{ fontSize: 13.5, color: "var(--ink)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{iv.clinic}</span>
            <span style={{ fontSize: 14, color: "var(--ink)", fontFamily: "var(--display)", fontWeight: 600 }}>¥{iv.amount}万</span>
            <span style={{ fontSize: 12.5, color: "var(--muted)", fontFamily: "var(--mono)" }}>{iv.issued}</span>
            <span style={{ fontSize: 12.5, color: iv.status === "未回収" ? "#c2705a" : "var(--muted)", fontFamily: "var(--mono)" }}>{iv.due}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 500, color: INVOICE_TONE[iv.status], letterSpacing: "0.05em" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: INVOICE_TONE[iv.status] }} />{iv.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
