import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { PostingRow } from "@/lib/supabase/database.types";
import { postingRowToPosting } from "./mappers";
import type { Posting } from "@/lib/types";

/**
 * クリニックの求人票一覧(公開中 + 下書き)。RLS によりメンバーのみ全件取得できる。
 * 応募者数は applications から集計してマージする。
 */
export async function getClinicPostings(clinicId: string): Promise<Posting[]> {
  const supabase = await createClient();

  const { data: rows, error } = await supabase
    .from("postings")
    .select("*")
    .eq("clinic_id", clinicId)
    .order("created_at", { ascending: false });
  if (error) throw error;

  const postings = (rows ?? []).map((r) => postingRowToPosting(r as PostingRow));

  // 応募者数の集計
  const ids = postings.map((p) => p.id);
  if (ids.length) {
    const { data: apps } = await supabase
      .from("applications")
      .select("posting_id")
      .in("posting_id", ids);
    const counts = new Map<string, number>();
    for (const a of apps ?? []) {
      counts.set(a.posting_id, (counts.get(a.posting_id) ?? 0) + 1);
    }
    for (const p of postings) p.applicants = counts.get(p.id) ?? 0;
  }

  return postings;
}
