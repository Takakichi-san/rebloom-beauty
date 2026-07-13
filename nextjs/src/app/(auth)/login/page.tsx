import Link from "next/link";
import { signInWithPassword } from "../actions";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { AuthShell, field, primaryBtn, lineBtn } from "../ui";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const configured = isSupabaseConfigured();

  return (
    <AuthShell title="ログイン" subtitle="ReBloom Beauty へおかえりなさい">
      {!configured && (
        <p style={{ color: "#b23", fontSize: 13, marginBottom: 16 }}>
          Supabase が未設定です。<code>.env.local</code> を設定してください。
        </p>
      )}
      {error && (
        <p style={{ color: "#b23", fontSize: 13, marginBottom: 16 }}>{error}</p>
      )}

      <form action={signInWithPassword} style={{ display: "grid", gap: 14 }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>メールアドレス</span>
          <input name="email" type="email" required style={field} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>パスワード</span>
          <input name="password" type="password" required style={field} />
        </label>
        <button type="submit" style={primaryBtn}>ログイン</button>
      </form>

      {/* 求職者向け : LINEログイン */}
      <div style={{ margin: "18px 0", textAlign: "center", color: "var(--muted)", fontSize: 12 }}>
        または
      </div>
      <a href="/api/auth/line" style={lineBtn}>LINEでログイン（求職者）</a>

      <p style={{ marginTop: 22, fontSize: 13, color: "var(--muted)", textAlign: "center" }}>
        アカウントをお持ちでない方は{" "}
        <Link href="/signup" style={{ color: "var(--primary-deep)" }}>新規登録</Link>
      </p>
    </AuthShell>
  );
}
