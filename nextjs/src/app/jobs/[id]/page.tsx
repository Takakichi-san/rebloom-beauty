import Link from "next/link";
import { notFound } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getJobById } from "@/lib/queries/jobs";
import { getCurrentUser } from "@/lib/auth";
import { applyToJob } from "../actions";
import { NotConfigured } from "@/components/db/NotConfigured";

export const dynamic = "force-dynamic";

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ applied?: string; error?: string }>;
}) {
  if (!isSupabaseConfigured()) return <NotConfigured />;

  const { id } = await params;
  const { applied, error } = await searchParams;
  const job = await getJobById(id);
  if (!job) notFound();

  const user = await getCurrentUser();
  const canApply = user?.role === "seeker";

  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "34px 24px 90px" }}>
      <Link href="/jobs" style={{ fontSize: 13, color: "var(--muted)", textDecoration: "none" }}>
        ← 求人一覧へ
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "18px 0 8px" }}>
        <span style={{ width: 30, height: 30, borderRadius: 8, background: job.clinicColor, display: "inline-block" }} />
        <span style={{ fontSize: 13, color: "var(--muted)" }}>
          {job.clinicName}・{job.clinicArea}・{job.clinicStation}
        </span>
      </div>
      <h1 style={{ fontFamily: "var(--serif, serif)", fontSize: 26, color: "var(--ink)", margin: "0 0 10px" }}>
        {job.title}
      </h1>
      <div style={{ fontSize: 15, color: "var(--ink-2)", marginBottom: 8 }}>
        {job.role}・{job.employ}・<strong>{job.salary}</strong>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
        {job.tags.map((t) => (
          <span key={t} style={{ fontSize: 12, color: "var(--primary-deep)", background: "var(--primary-soft)", borderRadius: 999, padding: "3px 10px" }}>
            {t}
          </span>
        ))}
      </div>

      <Section title="募集の概要">{job.summary}</Section>
      {job.points.length > 0 && (
        <Section title="ここがポイント">
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 2 }}>
            {job.points.map((p, i) => <li key={i}>{p}</li>)}
          </ul>
        </Section>
      )}
      <Section title="仕事内容">{job.detail}</Section>
      <Section title="応募資格">{job.require}</Section>
      {job.welcome && <Section title="歓迎条件">{job.welcome}</Section>}
      <Section title="勤務時間">{job.hours}</Section>
      <Section title="休日・休暇">{job.holiday}</Section>
      <Section title="待遇・福利厚生">{job.benefit.join("、")}</Section>

      <div style={{ position: "sticky", bottom: 0, paddingTop: 20 }}>
        {applied && (
          <p style={{ color: "#3f7a5e", fontSize: 14, marginBottom: 8 }}>
            この求人に応募しました。メッセージ画面で連絡をお待ちください。
          </p>
        )}
        {error && <p style={{ color: "#b23", fontSize: 14, marginBottom: 8 }}>{error}</p>}

        {canApply ? (
          <form action={applyToJob}>
            <input type="hidden" name="posting_id" value={job.id} />
            <button
              type="submit"
              style={{ width: "100%", padding: "14px 16px", borderRadius: 12, border: "none", background: "var(--primary)", color: "#fff", fontSize: 16, fontWeight: 600, cursor: "pointer" }}
            >
              この求人に応募する
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            style={{ display: "block", textAlign: "center", padding: "14px 16px", borderRadius: 12, background: "var(--primary)", color: "#fff", fontSize: 16, fontWeight: 600, textDecoration: "none" }}
          >
            ログインして応募する
          </Link>
        )}
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <h2 style={{ fontSize: 13, letterSpacing: ".08em", color: "var(--primary-deep)", margin: "0 0 6px" }}>
        {title}
      </h2>
      <div style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.9 }}>{children}</div>
    </section>
  );
}
