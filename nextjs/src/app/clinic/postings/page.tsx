import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getCurrentUser, getMyClinicId } from "@/lib/auth";
import { getClinicPostings } from "@/lib/queries/postings";
import { togglePublish } from "./actions";
import { NotConfigured } from "@/components/db/NotConfigured";

export const dynamic = "force-dynamic";

/** クリニックの求人管理(Supabase 実データ・CRUD)。 */
export default async function ClinicPostingsPage() {
  if (!isSupabaseConfigured()) return <NotConfigured />;

  const user = await getCurrentUser();
  if (!user) {
    return (
      <Guard>
        求人管理はクリニックアカウントのログインが必要です。
        <Link href="/login" style={{ color: "var(--primary-deep)", marginLeft: 6 }}>ログイン</Link>
      </Guard>
    );
  }

  const clinicId = await getMyClinicId();
  if (!clinicId) {
    return <Guard>このアカウントに紐づくクリニックがありません。運営にお問い合わせください。</Guard>;
  }

  const postings = await getClinicPostings(clinicId);

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "36px 24px 80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <p style={{ fontSize: 12, letterSpacing: ".14em", color: "var(--primary-deep)", margin: 0 }}>
            CLINIC · 求人管理
          </p>
          <h1 style={{ fontFamily: "var(--serif, serif)", fontSize: 26, color: "var(--ink)", margin: "4px 0 0" }}>
            掲載中の求人
          </h1>
        </div>
        <Link
          href="/clinic/postings/new"
          style={{ padding: "10px 16px", borderRadius: 10, background: "var(--primary)", color: "#fff", fontSize: 14, fontWeight: 600, textDecoration: "none" }}
        >
          + 新規作成
        </Link>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {postings.length === 0 && (
          <p style={{ color: "var(--muted)" }}>まだ求人票がありません。「新規作成」から追加してください。</p>
        )}
        {postings.map((p) => (
          <div key={p.id} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 14, padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span
                style={{
                  fontSize: 11, fontWeight: 600, padding: "2px 10px", borderRadius: 999,
                  color: p.status === "公開中" ? "#1f6b52" : "var(--muted)",
                  background: p.status === "公開中" ? "#dff0e8" : "var(--surface-2)",
                }}
              >
                {p.status}
              </span>
              <span style={{ fontSize: 12, color: "var(--muted)" }}>公開日 {p.posted}</span>
            </div>
            <h2 style={{ fontFamily: "var(--serif, serif)", fontSize: 17, color: "var(--ink)", margin: "0 0 4px" }}>
              {p.title || "（無題の求人票）"}
            </h2>
            <div style={{ fontSize: 13, color: "var(--ink-2)", marginBottom: 10 }}>
              {p.role}・{p.employ}・
              {p.hourly ? p.hourly : `${p.salaryType} ${p.salaryMin}〜${p.salaryMax}万円`}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12, color: "var(--muted)" }}>
              <span>応募 {p.applicants}</span>
              <span>閲覧 {p.views}</span>
              <form action={togglePublish} style={{ marginLeft: "auto" }}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="next_status" value={p.status === "公開中" ? "下書き" : "公開中"} />
                <button
                  type="submit"
                  style={{ padding: "6px 14px", borderRadius: 8, border: "1px solid var(--line-strong)", background: "var(--surface)", fontSize: 13, cursor: "pointer", color: "var(--ink)" }}
                >
                  {p.status === "公開中" ? "下書きに戻す" : "公開する"}
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

function Guard({ children }: { children: React.ReactNode }) {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "80px 24px", textAlign: "center", color: "var(--ink-2)", fontSize: 15 }}>
      {children}
    </main>
  );
}
