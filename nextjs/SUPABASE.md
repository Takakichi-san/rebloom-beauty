# ReBloom Beauty — Supabase セットアップ

このアプリは Next.js 16 (App Router) + Supabase（PostgreSQL / 認証 / ストレージ）で動きます。
プロトタイプ画面（`/`）はそのまま残しつつ、**DB接続済みの本番系ルート**を追加しています。

## DB接続済みルート

| ルート | 役割 | 権限 |
|---|---|---|
| `/jobs` | 公開中求人の一覧（実データ） | 誰でも |
| `/jobs/[id]` | 求人詳細 + 応募 | 閲覧は誰でも / 応募は求職者 |
| `/clinic/postings` | 自院の求人管理（公開/下書き切替） | クリニックメンバー |
| `/clinic/postings/new` | 求人票の新規作成 | クリニックメンバー |
| `/login` `/signup` | 認証（メール+パスワード / LINE） | — |

`/` の既存プロトタイプは静的データのままです（段階的に上のDB系へ移行していきます）。

---

## 1. セットアップ（ローカル / Docker）

Supabase CLI と Docker が必要です。

```bash
# CLI 導入（未導入の場合）
npm install -g supabase   # もしくは brew install supabase/tap/supabase

cd nextjs
supabase start            # ローカルの Postgres / Auth / Storage / Studio を起動
```

`supabase start` が **API URL / anon key / service_role key** を表示します。これを `.env.local` に設定します。

```bash
cp .env.example .env.local
# .env.local を編集して上記のキーを貼り付け
```

マイグレーションとシードを適用：

```bash
supabase db reset         # migrations/*.sql を適用し seed.sql を流し込む
node --env-file=.env.local supabase/seed-users.mjs   # デモユーザー・応募・メッセージ
```

開発サーバ：

```bash
npm run dev               # http://localhost:3000
```

- Supabase Studio: <http://localhost:54323>
- 確認メール / magiclink の受信箱(Inbucket): <http://localhost:54324>

### デモアカウント（パスワードは全て `password123`）

| 区分 | メール |
|---|---|
| 求職者 | `misaki@example.com` |
| クリニック | `lumiere@example.com` |
| 運営 | `admin@example.com` |

---

## 2. セットアップ（本番 / Supabase クラウド）

1. <https://supabase.com> でプロジェクトを作成
2. プロジェクトの **Settings → API** から URL / anon / service_role を取得し `.env.local`（本番はホスティングの環境変数）へ設定
3. マイグレーション適用：
   ```bash
   supabase link --project-ref <your-project-ref>
   supabase db push
   ```
4. 初期マスタ投入：Studio の SQL Editor で `supabase/seed.sql` を実行（任意）
5. `node --env-file=.env.local supabase/seed-users.mjs`（任意・デモデータ）

---

## 3. LINEログイン（求職者向け）

Supabase Auth は LINE を標準プロバイダとして持たないため、LINE Login (OIDC) を**自前のRoute Handler**で実装しています。

- 開始: `GET /api/auth/line`
- コールバック: `GET /api/auth/line/callback`

コールバックでは id_token を LINE の verify エンドポイントで検証し、`seeker_profiles.line_user_id`
で既存ユーザーを引き当て（無ければ service_role で作成）、magiclink→`verifyOtp` でブラウザに
Supabaseセッションを確立します。

### 設定手順

1. [LINE Developers](https://developers.line.biz/) で **プロバイダー** と **LINE Login チャネル** を作成
2. チャネルの **Callback URL** に以下を登録
   - ローカル: `http://localhost:3000/api/auth/line/callback`
   - 本番: `https://<your-domain>/api/auth/line/callback`
3. スコープ `openid` `profile` `email`（email は任意・審査が必要）を有効化
4. `.env.local` に設定
   ```
   LINE_CHANNEL_ID=...
   LINE_CHANNEL_SECRET=...
   ```

> `SUPABASE_SERVICE_ROLE_KEY` も必要です（ユーザー作成・magiclink 発行に使用）。
> 未設定時、LINEボタンは 501 を返す安全なスタブとして動作します。

---

## 4. スキーマ概要

| テーブル | 内容 |
|---|---|
| `profiles` | `auth.users` と 1:1。`role`（seeker/clinic/admin） |
| `clinics` / `clinic_members` | クリニック情報と運用メンバー |
| `postings` | 求人票（法定明示項目含む）。`status='公開中'` が求職者向け求人 |
| `seeker_profiles` / `career_items` / `documents` | 求職者プロフィール・職歴・応募書類メタ |
| `applications` / `saved_jobs` | 応募・保存求人 |
| `message_threads` / `messages` | クリニック↔求職者のメッセージ |
| `invoices` / `activity_log` | 運営（請求・アクティビティ） |

全テーブルで **Row Level Security** を有効化。ポリシーは `supabase/migrations/20260713000000_init.sql` を参照。
ストレージは `documents`（非公開・応募書類）と `avatars`（公開）バケット。

### 型の再生成

スキーマ変更後は型を再生成できます：

```bash
supabase gen types typescript --local > src/lib/supabase/database.types.ts
```

---

## 5. まだ静的データのまま（次の段階）

以下は現状プロトタイプ（`/`・zustand + `src/lib/data.ts`）のままで、DB移行が残っています：

- 求職者マイページ / メッセージ画面 / 応募者管理ボード / 運営コンソール
- 応募書類の Storage アップロードUI（ポリシー・バケットは用意済み）
- ミドルウェア（`src/proxy.ts`）でのロール別アクセス制御の厳密化
