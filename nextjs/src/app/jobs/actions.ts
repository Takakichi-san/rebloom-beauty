"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/**
 * 求人へ応募する。ログイン中の求職者のみ。
 * applications に (posting_id, seeker_id) を1件作成する(重複は無視)。
 */
export async function applyToJob(formData: FormData) {
  const postingId = String(formData.get("posting_id") ?? "");
  if (!postingId) return;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?error=${encodeURIComponent("応募にはログインが必要です")}`);
  }

  const { error } = await supabase.from("applications").insert({
    posting_id: postingId,
    seeker_id: user!.id,
    stage: "new",
  });

  // 一意制約違反(既に応募済み)は握りつぶす
  if (error && error.code !== "23505") {
    redirect(`/jobs/${postingId}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(`/jobs/${postingId}`);
  redirect(`/jobs/${postingId}?applied=1`);
}
