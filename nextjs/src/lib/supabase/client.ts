"use client";
import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";

/**
 * ブラウザ(Client Component)用の Supabase クライアント。
 * NEXT_PUBLIC_ の環境変数を使う。
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
