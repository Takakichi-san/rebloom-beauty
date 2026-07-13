import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "node:crypto";

/**
 * LINEログイン開始(求職者向け)。
 * LINE の認可エンドポイントへリダイレクトする。
 * 必要な環境変数:
 *   LINE_CHANNEL_ID       … LINE Login チャネルの Channel ID
 *   LINE_CHANNEL_SECRET   … コールバックで使用
 *   LINE_LOGIN_REDIRECT_URI (任意) … 既定は {origin}/api/auth/line/callback
 */
export async function GET(request: NextRequest) {
  const channelId = process.env.LINE_CHANNEL_ID;
  const { origin } = new URL(request.url);

  if (!channelId) {
    return NextResponse.json(
      { error: "LINE_CHANNEL_ID が未設定です。SUPABASE.md の LINE 設定を参照してください。" },
      { status: 501 },
    );
  }

  const redirectUri =
    process.env.LINE_LOGIN_REDIRECT_URI ?? `${origin}/api/auth/line/callback`;
  const state = randomUUID();
  const nonce = randomUUID();

  const authUrl = new URL("https://access.line.me/oauth2/v2.1/authorize");
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("client_id", channelId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("scope", "openid profile email");
  authUrl.searchParams.set("nonce", nonce);

  const res = NextResponse.redirect(authUrl.toString());
  // CSRF 対策の state を httpOnly Cookie に保存
  res.cookies.set("line_oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 600,
    path: "/",
  });
  return res;
}
