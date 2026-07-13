/** Supabase 未設定時に表示するプレースホルダ。 */
export function NotConfigured() {
  return (
    <main style={{ maxWidth: 640, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
      <h1 style={{ fontFamily: "var(--serif, serif)", fontSize: 26, color: "var(--ink)" }}>
        Supabase が未設定です
      </h1>
      <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.9, marginTop: 14 }}>
        このページは Supabase の実データを表示します。<br />
        <code>nextjs/.env.local</code> に接続情報を設定し、マイグレーションを適用してください。
        手順は <code>nextjs/SUPABASE.md</code> を参照してください。
      </p>
    </main>
  );
}
