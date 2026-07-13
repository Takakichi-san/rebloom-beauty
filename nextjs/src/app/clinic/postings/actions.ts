"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getMyClinicId } from "@/lib/auth";

/** 求人票を新規作成(下書き)。ログイン中のクリニックメンバーのみ。 */
export async function createPosting(formData: FormData) {
  const clinicId = await getMyClinicId();
  if (!clinicId) {
    redirect(`/login?error=${encodeURIComponent("クリニックとしてログインしてください")}`);
  }

  const supabase = await createClient();
  const tags = String(formData.get("tags") ?? "")
    .split(/[、,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const { data, error } = await supabase
    .from("postings")
    .insert({
      clinic_id: clinicId!,
      title: String(formData.get("title") ?? ""),
      job_role: String(formData.get("job_role") ?? ""),
      employment_type: String(formData.get("employment_type") ?? "正社員"),
      salary_type: String(formData.get("salary_type") ?? "月給"),
      salary_min: Number(formData.get("salary_min") ?? 0) || null,
      salary_max: Number(formData.get("salary_max") ?? 0) || null,
      summary: String(formData.get("summary") ?? ""),
      detail: String(formData.get("detail") ?? ""),
      tags,
      inexperienced: tags.includes("未経験歓迎"),
      status: "下書き",
    })
    .select("id")
    .single();

  if (error) {
    redirect(`/clinic/postings/new?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/clinic/postings");
  redirect(`/clinic/postings?created=${data!.id}`);
}

/** 公開状態を切り替える(公開中 ⇄ 下書き)。 */
export async function togglePublish(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const next = String(formData.get("next_status") ?? "公開中") as "公開中" | "下書き";
  if (!id) return;

  const supabase = await createClient();
  const { error } = await supabase
    .from("postings")
    .update({
      status: next,
      published_at: next === "公開中" ? new Date().toISOString() : null,
    })
    .eq("id", id);

  if (error) {
    redirect(`/clinic/postings?error=${encodeURIComponent(error.message)}`);
  }
  revalidatePath("/clinic/postings");
  redirect("/clinic/postings");
}
