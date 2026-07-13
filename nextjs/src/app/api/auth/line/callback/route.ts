import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

/**
 * LINEログインのコールバック。
 *   1. state を検証し、認可コードをアクセストークン + id_token に交換
 *   2. id_token を LINE の verify エンドポイントで検証し、sub(=LINEユーザーID) を取得
 *   3. seeker_profiles.line_user_id で既存ユーザーを検索。無ければ admin で作成
 *   4. magiclink を発行 → verifyOtp でこのブラウザに Supabase セッションを確立
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const cookieState = request.cookies.get("line_oauth_state")?.value;

  const fail = (msg: string) =>
    NextResponse.redirect(`${origin}/login?error=${encodeURIComponent(msg)}`);

  if (!code || !state || !cookieState || state !== cookieState) {
    return fail("LINEログインの検証に失敗しました");
  }

  const channelId = process.env.LINE_CHANNEL_ID;
  const channelSecret = process.env.LINE_CHANNEL_SECRET;
  if (!channelId || !channelSecret) {
    return fail("LINEチャネルが未設定です");
  }

  const redirectUri =
    process.env.LINE_LOGIN_REDIRECT_URI ?? `${origin}/api/auth/line/callback`;

  // 1. コード → トークン
  const tokenRes = await fetch("https://api.line.me/oauth2/v2.1/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: channelId,
      client_secret: channelSecret,
    }),
  });
  if (!tokenRes.ok) return fail("トークン取得に失敗しました");
  const token = (await tokenRes.json()) as { id_token?: string };
  if (!token.id_token) return fail("id_token がありません");

  // 2. id_token 検証(LINE の verify エンドポイント)
  const verifyRes = await fetch("https://api.line.me/oauth2/v2.1/verify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ id_token: token.id_token, client_id: channelId }),
  });
  if (!verifyRes.ok) return fail("id_token の検証に失敗しました");
  const claims = (await verifyRes.json()) as {
    sub: string;
    name?: string;
    email?: string;
  };
  const lineUserId = claims.sub;
  const displayName = claims.name ?? "LINEユーザー";
  // email スコープが無い場合は合成メールで代替(ログイン用の内部識別子)
  const email = claims.email ?? `line_${lineUserId}@line.rebloom.local`;

  // 3. 既存ユーザーの検索 / 作成
  const admin = createAdminClient();

  const { data: existing } = await admin
    .from("seeker_profiles")
    .select("id")
    .eq("line_user_id", lineUserId)
    .maybeSingle();

  let userEmail = email;

  if (existing) {
    const { data: userRow } = await admin.auth.admin.getUserById(existing.id);
    userEmail = userRow.user?.email ?? email;
  } else {
    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: { role: "seeker", display_name: displayName },
    });
    if (createErr || !created.user) return fail("ユーザー作成に失敗しました");
    // handle_new_user トリガが seeker_profiles を作るので、LINE ID を紐付ける
    await admin
      .from("seeker_profiles")
      .update({ line_user_id: lineUserId, name: displayName, verified: true, source: "LINE" })
      .eq("id", created.user.id);
    userEmail = email;
  }

  // 4. magiclink → verifyOtp でこのブラウザにセッションを確立
  const { data: link, error: linkErr } = await admin.auth.admin.generateLink({
    type: "magiclink",
    email: userEmail,
  });
  if (linkErr || !link.properties?.hashed_token) {
    return fail("セッション発行に失敗しました");
  }

  const supabase = await createClient();
  const { error: otpErr } = await supabase.auth.verifyOtp({
    type: "magiclink",
    token_hash: link.properties.hashed_token,
  });
  if (otpErr) return fail("ログインに失敗しました");

  const res = NextResponse.redirect(`${origin}/`);
  res.cookies.delete("line_oauth_state");
  return res;
}
