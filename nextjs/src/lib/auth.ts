import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { ProfileRow, UserRole } from "@/lib/supabase/database.types";

export interface CurrentUser {
  id: string;
  email: string | null;
  role: UserRole;
  displayName: string | null;
}

/**
 * 現在ログイン中のユーザーとプロフィール(ロール)を返す。未ログインなら null。
 */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle<ProfileRow>();

  return {
    id: user.id,
    email: user.email ?? null,
    role: profile?.role ?? "seeker",
    displayName: profile?.display_name ?? null,
  };
}

/**
 * ログイン中のユーザーが所属する最初のクリニックIDを返す(clinic ロール用)。
 */
export async function getMyClinicId(): Promise<string | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("clinic_members")
    .select("clinic_id")
    .eq("profile_id", user.id)
    .limit(1)
    .maybeSingle();

  return data?.clinic_id ?? null;
}
