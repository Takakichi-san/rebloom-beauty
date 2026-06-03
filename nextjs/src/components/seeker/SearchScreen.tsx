"use client";
import { useState } from "react";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { useAppStore } from "@/store/useAppStore";
import type { Job } from "@/lib/types";
import { CLINICS } from "@/lib/data";

const ROLE_FILTERS = ["すべて", "カウンセラー", "看護師", "受付", "エステ"];

function JobCard({ job }: { job: Job }) {
  const { saved, toggleSave, setSelectedJob, setTab } = useAppStore();
  const c = CLINICS[job.clinic];
  const isSaved = saved.includes(job.id);

  const open = () => { setSelectedJob(job); setTab("search"); };

  return (
    <div onClick={open} style={{
      background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "var(--card-radius)",
      padding: 24, cursor: "pointer", transition: "box-shadow .18s, transform .12s, border-color .18s", position: "relative",
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 18px 44px -28px rgba(140,77,56,.4)"; e.currentTarget.style.borderColor = "color-mix(in oklab, var(--primary) 40%, var(--line))"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = "var(--line)"; e.currentTarget.style.transform = "none"; }}>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ width: 92, flexShrink: 0 }}><Placeholder label="clinic photo" h={92} radius={12} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {job.isNew && <Tag tone="new">新着</Tag>}
              {job.featured && <Tag tone="accent"><Icon name="sparkle" size={12} />注目</Tag>}
              {job.inexperienced && <Tag tone="new">未経験歓迎</Tag>}
              <Tag>{job.employ}</Tag>
            </div>
            <button onClick={e => { e.stopPropagation(); toggleSave(job.id); }} style={{ border: "none", background: "transparent", cursor: "pointer", padding: 2, color: isSaved ? "var(--primary)" : "var(--muted)", flexShrink: 0 }}>
              <Icon name="bookmark" size={20} color={isSaved ? "var(--primary)" : "var(--muted)"} stroke={isSaved ? 0 : 1.6} />
            </button>
          </div>
          <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 500, color: "var(--ink)", lineHeight: 1.6, fontFamily: "var(--serif)", letterSpacing: "0.04em" }}>{job.title}</h3>
          <div style={{ fontSize: 13.5, color: "var(--muted)", display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.color }} />{c.name}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px", marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--line)", fontSize: 13, color: "var(--ink-2)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}><Icon name="yen" size={16} color="var(--primary)" />{job.salary}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}><Icon name="pin" size={16} color="var(--primary)" />{c.area}・{c.line}</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, marginLeft: "auto", color: "var(--muted)", fontSize: 12, whiteSpace: "nowrap" }}>
          <Icon name="heart" size={14} />{job.popular}人が興味あり · {job.posted}
        </span>
      </div>
    </div>
  );
}

export function SearchScreen({ jobs }: { jobs: Job[] }) {
  const [role, setRole] = useState("すべて");
  const [inexpOnly, setInexp] = useState(false);
  const [q, setQ] = useState("");

  const filtered = jobs.filter(j =>
    (role === "すべて" || j.role === role) &&
    (!inexpOnly || j.inexperienced) &&
    (q === "" || (j.title + CLINICS[j.clinic].name).includes(q))
  );

  return (
    <div>
      <div style={{ padding: "60px 4px 52px", marginBottom: 36, position: "relative", borderBottom: "1px solid var(--line)" }}>
        <p style={{ margin: "0 0 18px", fontFamily: "var(--display)", fontSize: 15, fontWeight: 500, fontStyle: "italic", color: "var(--primary)", letterSpacing: "0.32em" }}>Bloom your beauty career</p>
        <h1 style={{ margin: "0 0 22px", fontSize: 38, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", lineHeight: 1.7, letterSpacing: "0.1em", maxWidth: 620 }}>
          美容のしごとで、<br />あなたの魅力を、<span style={{ color: "var(--primary)", fontWeight: 500 }}>もう一度。</span>
        </h1>
        <p style={{ margin: "0 0 34px", fontSize: 14.5, color: "var(--ink-2)", lineHeight: 2.1, letterSpacing: "0.06em", maxWidth: 540 }}>
          カウンセラー・看護師・受付・エステ。<br />美容業界専門のマッチングで、あなたらしく咲ける場所と出会う。
        </p>
        <div style={{ display: "flex", gap: 10, maxWidth: 640 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12, background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 6, padding: "6px 6px 6px 20px" }}>
            <Icon name="search" size={19} color="var(--muted)" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="職種・クリニック名・エリアで検索" style={{ border: "none", outline: "none", flex: 1, fontSize: 15, fontFamily: "var(--sans)", color: "var(--ink)", background: "transparent", letterSpacing: "0.06em" }} />
            <Button size="md">検索</Button>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 8, background: "var(--surface)", padding: 5, borderRadius: 999, border: "1px solid var(--line)" }}>
          {ROLE_FILTERS.map(r => (
            <button key={r} onClick={() => setRole(r)} style={{
              border: "none", cursor: "pointer", padding: "8px 18px", borderRadius: 999, fontSize: 13,
              fontWeight: 500, fontFamily: "var(--sans)", whiteSpace: "nowrap", letterSpacing: "0.08em",
              background: role === r ? "var(--primary)" : "transparent",
              color: role === r ? "#fff" : "var(--ink-2)", transition: "background .15s",
            }}>{r}</button>
          ))}
        </div>
        <button onClick={() => setInexp(!inexpOnly)} style={{
          display: "flex", alignItems: "center", gap: 7, cursor: "pointer", padding: "9px 16px",
          borderRadius: 999, fontSize: 13.5, fontWeight: 600, fontFamily: "var(--sans)",
          background: inexpOnly ? "var(--primary-soft)" : "var(--surface)",
          color: inexpOnly ? "var(--primary-deep)" : "var(--ink-2)",
          border: `1px solid ${inexpOnly ? "transparent" : "var(--line)"}`,
        }}>
          <span style={{ width: 16, height: 16, borderRadius: 5, border: `1.5px solid ${inexpOnly ? "var(--primary)" : "var(--muted)"}`, background: inexpOnly ? "var(--primary)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inexpOnly && <Icon name="check" size={11} color="#fff" stroke={2.5} />}
          </span>
          未経験歓迎のみ
        </button>
        <span style={{ marginLeft: "auto", fontSize: 13.5, color: "var(--muted)", whiteSpace: "nowrap" }}><b style={{ color: "var(--ink)" }}>{filtered.length}</b> 件の求人</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map(j => <JobCard key={j.id} job={j} />)}
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 60, color: "var(--muted)" }}>条件に合う求人が見つかりませんでした。</div>}
      </div>
    </div>
  );
}
