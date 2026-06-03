"use client";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Placeholder } from "@/components/ui/Placeholder";
import { useAppStore } from "@/store/useAppStore";
import { CLINICS } from "@/lib/data";
import type { Job } from "@/lib/types";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 26 }}>
      <h2 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 500, color: "var(--ink)", fontFamily: "var(--serif)", letterSpacing: "0.1em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 24, height: 1, background: "var(--primary)" }} />{title}
      </h2>
      {children}
    </div>
  );
}

export function JobDetail({ job }: { job: Job }) {
  const { saved, toggleSave, applied, applyJob, setSelectedJob } = useAppStore();
  const c = CLINICS[job.clinic];
  const isApplied = applied.includes(job.id);
  const isSaved = saved.includes(job.id);

  return (
    <div style={{ maxWidth: 820, margin: "0 auto" }}>
      <button onClick={() => setSelectedJob(null)} style={{ display: "flex", alignItems: "center", gap: 6, border: "none", background: "transparent", cursor: "pointer", color: "var(--muted)", fontSize: 14, marginBottom: 16, fontFamily: "var(--sans)", padding: 0 }}>
        <span style={{ transform: "scaleX(-1)", display: "inline-flex" }}><Icon name="arrow" size={16} /></span>求人一覧へ戻る
      </button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        {job.featured && <Tag tone="accent"><Icon name="sparkle" size={12} />注目の求人</Tag>}
        {job.inexperienced && <Tag tone="new">未経験歓迎</Tag>}
        {job.tags.map(t => <Tag key={t}>{t}</Tag>)}
      </div>
      <h1 style={{ margin: "0 0 16px", fontSize: 28, fontWeight: 400, color: "var(--ink)", fontFamily: "var(--serif)", lineHeight: 1.6, letterSpacing: "0.08em" }}>{job.title}</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Avatar name={c.name} color={c.color} size={40} />
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>{c.name}</div>
          <div style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}><Icon name="pin" size={13} />{c.area}・{c.line}</div>
        </div>
      </div>

      <Placeholder label="clinic interior / team photo" h={260} radius={18} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, margin: "20px 0 8px" }}>
        {([["yen", "給与", job.salary], ["clock", "勤務時間", job.hours], ["cal", "休日", job.holiday]] as [string,string,string][]).map(([ic, l, v]) => (
          <div key={l} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--primary)", fontSize: 12.5, fontWeight: 600, marginBottom: 8 }}><Icon name={ic} size={15} />{l}</div>
            <div style={{ fontSize: 14, color: "var(--ink)", lineHeight: 1.5, fontWeight: 500 }}>{v}</div>
          </div>
        ))}
      </div>

      <Section title="この求人について">
        <p style={{ margin: 0, lineHeight: 1.9, color: "var(--ink-2)", fontSize: 15 }}>{job.summary}</p>
      </Section>
      <Section title="3つのポイント">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {job.points.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary-deep)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, flexShrink: 0, fontFamily: "var(--serif)" }}>{i + 1}</span>
              <span style={{ lineHeight: 1.7, color: "var(--ink-2)", fontSize: 15, paddingTop: 3 }}>{p}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="仕事内容">
        <p style={{ margin: 0, lineHeight: 1.9, color: "var(--ink-2)", fontSize: 15 }}>{job.detail}</p>
      </Section>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Section title="応募資格"><p style={{ margin: 0, lineHeight: 1.8, color: "var(--ink-2)", fontSize: 14.5 }}>{job.require}</p></Section>
        <Section title="歓迎する人物像"><p style={{ margin: 0, lineHeight: 1.8, color: "var(--ink-2)", fontSize: 14.5 }}>{job.welcome}</p></Section>
      </div>
      <Section title="待遇・福利厚生">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {job.benefit.map(b => <span key={b} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999, padding: "7px 15px", fontSize: 13.5, color: "var(--ink-2)" }}>{b}</span>)}
        </div>
      </Section>

      <div style={{ height: 90 }} />
      <div style={{ position: "sticky", bottom: 16, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 18, padding: 16, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 18px 44px -24px rgba(60,30,40,.5)" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "var(--muted)" }}>{c.name}</div>
          <div style={{ fontSize: 15.5, fontWeight: 600, color: "var(--ink)" }}>{job.salary}</div>
        </div>
        <Button variant="ghost" icon="bookmark" onClick={() => toggleSave(job.id)}>{isSaved ? "保存済み" : "保存"}</Button>
        {isApplied
          ? <Button variant="soft" icon="check">応募済み</Button>
          : <Button size="lg" icon="send" onClick={() => applyJob(job)}>この求人に応募する</Button>}
      </div>
    </div>
  );
}
