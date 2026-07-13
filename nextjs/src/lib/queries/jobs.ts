import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { ClinicRow, PostingRow } from "@/lib/supabase/database.types";
import { postingRowToJob, type JobWithClinic } from "./mappers";

/**
 * 公開中の求人一覧(求職者向け)。RLS により誰でも '公開中' の postings を読める。
 */
export async function getPublishedJobs(): Promise<JobWithClinic[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("postings")
    .select("*, clinics(*)")
    .eq("status", "公開中")
    .order("published_at", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => {
    const { clinics, ...posting } = row as PostingRow & { clinics: ClinicRow | null };
    return postingRowToJob(posting as PostingRow, clinics ?? null);
  });
}

/** 求人1件の取得 */
export async function getJobById(id: string): Promise<JobWithClinic | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("postings")
    .select("*, clinics(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const { clinics, ...posting } = data as PostingRow & { clinics: ClinicRow | null };
  return postingRowToJob(posting as PostingRow, clinics ?? null);
}
