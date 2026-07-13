// デモ用の認証ユーザー + プロフィール + 応募 + メッセージを投入するスクリプト。
// 前提: supabase/seed.sql 適用済み(clinics / postings が存在)。
//
// 実行:
//   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node supabase/seed-users.mjs
// または nextjs/.env.local を読み込んで:
//   node --env-file=.env.local supabase/seed-users.mjs
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("NEXT_PUBLIC_SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY が必要です");
  process.exit(1);
}

const admin = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const LUMIERE = "11111111-1111-1111-1111-111111111101";
const POSTING_COUNSELOR = "22222222-0000-0000-0000-000000000001";
const PASSWORD = "password123";

/** ユーザーを作成(既存ならそのIDを返す)。 */
async function ensureUser(email, role, displayName) {
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password: PASSWORD,
    email_confirm: true,
    user_metadata: { role, display_name: displayName },
  });
  if (!error) return data.user.id;

  if (String(error.message).includes("already been registered") || error.status === 422) {
    // 既存ユーザーを検索
    const { data: list } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    const found = list.users.find((u) => u.email === email);
    if (found) return found.id;
  }
  throw error;
}

async function main() {
  console.log("→ デモユーザーを作成中...");

  const seekerId = await ensureUser("misaki@example.com", "seeker", "佐藤 美咲");
  const clinicUserId = await ensureUser("lumiere@example.com", "clinic", "ルミエール採用担当");
  const adminId = await ensureUser("admin@example.com", "admin", "運営 管理者");

  // ロールを念のため確定(トリガで作成済みの profiles を更新)
  await admin.from("profiles").update({ role: "seeker" }).eq("id", seekerId);
  await admin.from("profiles").update({ role: "clinic" }).eq("id", clinicUserId);
  await admin.from("profiles").update({ role: "admin" }).eq("id", adminId);

  // 求職者プロフィール
  await admin.from("seeker_profiles").upsert({
    id: seekerId,
    name: "佐藤 美咲",
    kana: "さとう みさき",
    age: 26,
    area: "東京都 世田谷区",
    headline: "アパレル販売 4年 → 美容業界へ挑戦したい",
    status: "美容業界は未経験 / 接客経験あり",
    want_role: ["カウンセラー", "受付"],
    want_employ: "正社員",
    want_area: "東京都",
    qualifications: ["普通自動車免許", "日商簿記3級"],
    pr: "接客を通じてお客様の「嬉しい」をつくることにやりがいを感じてきました。美容を通じて一人ひとりの自信を支えるカウンセラーになりたいと考えています。",
    source: "Instagram",
    verified: true,
    completion: 85,
  });

  await admin.from("career_items").delete().eq("seeker_id", seekerId);
  await admin.from("career_items").insert([
    { seeker_id: seekerId, period: "2022.04 - 現在", title: "アパレルブランド 販売スタッフ", description: "店頭接客・顧客管理・売上管理。月間個人売上目標を12ヶ月連続達成。", sort_order: 0 },
    { seeker_id: seekerId, period: "2020.04 - 2022.03", title: "カフェ ホールスタッフ", description: "接客・レジ・新人教育を担当。", sort_order: 1 },
  ]);

  // クリニックメンバー(ルミエール)
  await admin.from("clinic_members").upsert({ clinic_id: LUMIERE, profile_id: clinicUserId, role_in_clinic: "admin" });

  // 応募(ルミエールのカウンセラー求人へ)
  const { data: app } = await admin
    .from("applications")
    .upsert(
      { posting_id: POSTING_COUNSELOR, seeker_id: seekerId, stage: "review", match: 92, summary: "接客経験4年。顧客対応とホスピタリティに強み。美容業界は未経験だが学習意欲が高い。" },
      { onConflict: "posting_id,seeker_id" },
    )
    .select("id")
    .single();

  // メッセージスレッド + 初期メッセージ
  if (app) {
    const { data: thread } = await admin
      .from("message_threads")
      .upsert({ application_id: app.id, clinic_id: LUMIERE, seeker_id: seekerId }, { onConflict: "application_id" })
      .select("id")
      .single();

    if (thread) {
      const { count } = await admin
        .from("messages")
        .select("id", { count: "exact", head: true })
        .eq("thread_id", thread.id);
      if (!count) {
        await admin.from("messages").insert([
          { thread_id: thread.id, sender: "clinic", sender_id: clinicUserId, body: "佐藤様、この度はルミエール美容クリニックへご応募いただきありがとうございます。採用担当の山田です。" },
          { thread_id: thread.id, sender: "clinic", sender_id: clinicUserId, body: "ご経歴を拝見しました。接客経験が豊富で、当院の求める人物像にとてもマッチしていると感じております。" },
          { thread_id: thread.id, sender: "seeker", sender_id: seekerId, body: "ご連絡ありがとうございます。美容業界は未経験ですが、これまでの接客経験を活かして挑戦したいと考えております。" },
          { thread_id: thread.id, sender: "clinic", sender_id: clinicUserId, body: "未経験でも研修制度が充実しておりますのでご安心ください。よろしければ一度、オンラインで面談の機会をいただけますか？", action: "schedule" },
        ]);
      }
    }
  }

  console.log("✓ 完了しました。デモアカウント(パスワードは全て password123):");
  console.log("   求職者   : misaki@example.com");
  console.log("   クリニック: lumiere@example.com");
  console.log("   運営     : admin@example.com");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
