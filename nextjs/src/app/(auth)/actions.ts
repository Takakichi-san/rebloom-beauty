"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/lib/supabase/database.types";

const HOME_BY_ROLE: Record<UserRole, string> = {
  seeker: "/",
  clinic: "/",
  admin: "/",
};

/** メール + パスワードでログイン */
export async function signInWithPassword(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }
  redirect("/");
}

/** メール + パスワードで新規登録。role はフォームから受け取る(seeker/clinic)。 */
export async function signUpWithPassword(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const displayName = String(formData.get("display_name") ?? "");
  const role = (String(formData.get("role") ?? "seeker") as UserRole) || "seeker";

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // handle_new_user トリガがこの metadata を読んで profiles.role を決める
      data: { role, display_name: displayName },
    },
  });
  if (error) {
    redirect(`/signup?error=${encodeURIComponent(error.message)}`);
  }
  redirect(HOME_BY_ROLE[role] ?? "/");
}

/** ログアウト */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
