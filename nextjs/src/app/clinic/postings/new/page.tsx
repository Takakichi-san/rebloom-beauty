import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { createPosting } from "../actions";
import { NotConfigured } from "@/components/db/NotConfigured";
import { field } from "@/app/(auth)/ui";

export const dynamic = "force-dynamic";

export default async function NewPostingPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (!isSupabaseConfigured()) return <NotConfigured />;
  const { error } = await searchParams;

  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "36px 24px 80px" }}>
      <Link href="/clinic/postings" style={{ fontSize: 13, color: "var(--muted)", textDecoration: "none" }}>
        ← 求人管理へ
      </Link>
      <h1 style={{ fontFamily: "var(--serif, serif)", fontSize: 24, color: "var(--ink)", margin: "16px 0 20px" }}>
        求人票を新規作成
      </h1>
      {error && <p style={{ color: "#b23", fontSize: 13, marginBottom: 14 }}>{error}</p>}

      <form action={createPosting} style={{ display: "grid", gap: 14 }}>
        <Row label="求人タイトル">
          <input name="title" required style={field} placeholder="美容カウンセラー（受付・施術カウンセリング）" />
        </Row>
        <Row label="職種">
          <input name="job_role" required style={field} placeholder="カウンセラー" />
        </Row>
        <Row label="雇用形態">
          <select name="employment_type" defaultValue="正社員" style={field}>
            <option>正社員</option>
            <option>契約社員</option>
            <option>アルバイト・パート</option>
          </select>
        </Row>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          <Row label="給与形態">
            <select name="salary_type" defaultValue="月給" style={field}>
              <option>月給</option>
              <option>時給</option>
            </select>
          </Row>
          <Row label="下限(万円)">
            <input name="salary_min" type="number" style={field} placeholder="28" />
          </Row>
          <Row label="上限(万円)">
            <input name="salary_max" type="number" style={field} placeholder="45" />
          </Row>
        </div>
        <Row label="タグ(読点区切り)">
          <input name="tags" style={field} placeholder="未経験歓迎、研修充実、賞与年2回" />
        </Row>
        <Row label="募集の概要">
          <textarea name="summary" rows={3} style={{ ...field, resize: "vertical" }} />
        </Row>
        <Row label="仕事内容">
          <textarea name="detail" rows={4} style={{ ...field, resize: "vertical" }} />
        </Row>
        <button
          type="submit"
          style={{ padding: "12px 16px", borderRadius: 10, border: "none", background: "var(--primary)", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", marginTop: 4 }}
        >
          下書きとして保存
        </button>
        <p style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>
          保存後、一覧の「公開する」で求職者向けに公開できます。
        </p>
      </form>
    </main>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "grid", gap: 6 }}>
      <span style={{ fontSize: 13, color: "var(--muted)" }}>{label}</span>
      {children}
    </label>
  );
}
