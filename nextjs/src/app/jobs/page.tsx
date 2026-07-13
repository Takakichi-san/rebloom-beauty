import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getPublishedJobs } from "@/lib/queries/jobs";
import { NotConfigured } from "@/components/db/NotConfigured";

export const dynamic = "force-dynamic";

/**
 * 求人一覧(Supabase 実データ)。RLS により誰でも公開中求人を閲覧できる。
 * プロトタイプ(/)とは別の、DB接続済みの本番系ページ。
 */
export default async function JobsPage() {
  if (!isSupabaseConfigured()) return <NotConfigured />;

  const jobs = await getPublishedJobs();

  return (
    <main style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px 80px" }}>
      <p style={{ fontSize: 12, letterSpacing: ".14em", color: "var(--primary-deep)", margin: 0 }}>
        JOBS · Supabase 実データ
      </p>
      <h1 style={{ fontFamily: "var(--serif, serif)", fontSize: 30, color: "var(--ink)", margin: "6px 0 4px" }}>
        求人を探す
      </h1>
      <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 26 }}>
        公開中の求人 {jobs.length} 件
      </p>

      <div style={{ display: "grid", gap: 16 }}>
        {jobs.map((job) => (
          <Link
            key={job.id}
            href={`/jobs/${job.id}`}
            style={{
              display: "block",
              textDecoration: "none",
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: 16,
              padding: "20px 22px",
              boxShadow: "0 12px 30px -24px rgba(44,44,42,.35)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span
                style={{
                  width: 28, height: 28, borderRadius: 8, background: job.clinicColor,
                  display: "inline-block", flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13, color: "var(--muted)" }}>
                {job.clinicName}・{job.clinicArea}
              </span>
              {job.isNew && (
                <span style={{ fontSize: 11, color: "#fff", background: "var(--primary)", borderRadius: 999, padding: "2px 8px" }}>
                  新着
                </span>
              )}
            </div>
            <h2 style={{ fontFamily: "var(--serif, serif)", fontSize: 18, color: "var(--ink)", margin: "0 0 6px" }}>
              {job.title}
            </h2>
            <div style={{ fontSize: 14, color: "var(--ink-2)", marginBottom: 10 }}>
              {job.role}・{job.employ}・{job.salary}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {job.tags.map((t) => (
                <span key={t} style={{ fontSize: 12, color: "var(--primary-deep)", background: "var(--primary-soft)", borderRadius: 999, padding: "3px 10px" }}>
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
