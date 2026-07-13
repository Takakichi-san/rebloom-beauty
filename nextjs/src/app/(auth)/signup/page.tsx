import Link from "next/link";
import { signUpWithPassword } from "../actions";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { AuthShell, field, primaryBtn, lineBtn } from "../ui";

export const dynamic = "force-dynamic";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; role?: string }>;
}) {
  const { error, role } = await searchParams;
  const configured = isSupabaseConfigured();
  const defaultRole = role === "clinic" ? "clinic" : "seeker";

  return (
    <AuthShell title="新規登録" subtitle="ReBloom Beauty をはじめる">
      {!configured && (
        <p style={{ color: "#b23", fontSize: 13, marginBottom: 16 }}>
          Supabase が未設定です。<code>.env.local</code> を設定してください。
        </p>
      )}
      {error && (
        <p style={{ color: "#b23", fontSize: 13, marginBottom: 16 }}>{error}</p>
      )}

      <form action={signUpWithPassword} style={{ display: "grid", gap: 14 }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>お名前 / 事業者名</span>
          <input name="display_name" type="text" required style={field} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>メールアドレス</span>
          <input name="email" type="email" required style={field} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>パスワード</span>
          <input name="password" type="password" required minLength={6} style={field} />
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>登録区分</span>
          <select name="role" defaultValue={defaultRole} style={field}>
            <option value="seeker">求職者として登録</option>
            <option value="clinic">クリニックとして登録</option>
          </select>
        </label>
        <button type="submit" style={primaryBtn}>登録する</button>
      </form>

      <div style={{ margin: "18px 0", textAlign: "center", color: "var(--muted)", fontSize: 12 }}>
        または
      </div>
      <a href="/api/auth/line" style={lineBtn}>LINEで登録（求職者）</a>

      <p style={{ marginTop: 22, fontSize: 13, color: "var(--muted)", textAlign: "center" }}>
        すでにアカウントをお持ちの方は{" "}
        <Link href="/login" style={{ color: "var(--primary-deep)" }}>ログイン</Link>
      </p>
    </AuthShell>
  );
}
