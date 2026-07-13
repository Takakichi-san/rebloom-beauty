-- ReBloom Beauty — 初期スキーマ
-- 美容業界の人材マッチング媒体。求職者(seeker) / クリニック(clinic) / 運営(admin) の3ロール。
-- すべての表で Row Level Security を有効化し、末尾でポリシーを定義する。

create extension if not exists "pgcrypto";

-- =====================================================================
-- 列挙型
-- =====================================================================
create type user_role        as enum ('seeker', 'clinic', 'admin');
create type posting_status   as enum ('公開中', '下書き');
create type review_status    as enum ('未審査', '要確認', '承認', '却下');
create type application_stage as enum ('new', 'review', 'passed');
create type sender_role       as enum ('clinic', 'seeker');

-- =====================================================================
-- profiles : auth.users と 1:1。ロールと表示名を持つ。
-- =====================================================================
create table profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  role         user_role not null default 'seeker',
  display_name text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- =====================================================================
-- clinics : クリニック(契約企業)の基本情報 + 運営から見た契約情報
-- =====================================================================
create table clinics (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique,
  name            text not null,
  area            text,
  nearest_station text,               -- プロトタイプの line
  color           text,
  address         text,               -- 就業場所(workplace)
  -- 運営(admin)向けの契約情報
  plan            text,
  status          text default 'トライアル',
  mrr             integer default 0,  -- 月次売上(万円)
  cs_owner        text,               -- 担当CS
  joined_on       text,
  contract_end    text,
  last_active     text,
  health          text default 'good',-- good / watch / risk
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- どの profile がどの clinic を運用できるか
create table clinic_members (
  clinic_id      uuid not null references clinics(id) on delete cascade,
  profile_id     uuid not null references profiles(id) on delete cascade,
  role_in_clinic text not null default 'admin',
  created_at     timestamptz not null default now(),
  primary key (clinic_id, profile_id)
);

-- =====================================================================
-- postings : 求人票(唯一の情報源)。求職者向けの「求人」は status='公開中' の postings。
--            職業安定法の法定明示項目を含む。
-- =====================================================================
create table postings (
  id                uuid primary key default gen_random_uuid(),
  clinic_id         uuid not null references clinics(id) on delete cascade,
  title             text not null default '',
  job_role          text,             -- カウンセラー/看護師/受付/エステ 等
  employment_type   text,             -- 正社員/アルバイト・パート 等
  status            posting_status not null default '下書き',
  -- 給与
  salary_type       text,             -- 月給/時給
  salary_min        integer,
  salary_max        integer,
  hourly            text,
  salary_scope      text,
  -- タグ・特徴
  tags              text[] not null default '{}',
  inexperienced     boolean not null default false,
  featured          boolean not null default false,
  points            text[] not null default '{}',
  -- 本文
  summary           text default '',
  detail            text default '',
  detail_scope      text,
  require           text default '',
  welcome           text default '',
  -- 就業条件(法定明示)
  workplace         text,
  workplace_scope   text,
  hours             text,
  break_time        text,
  overtime          text,
  holiday           text,
  insurance         text[] not null default '{}',
  allowance         text,
  smoking           text,
  contract_type     text,
  renewal_rule      text,
  probation_has     text,
  probation_term    text,
  fixed_overtime_has text,
  fixed_overtime    text,
  -- 運営モデレーション
  review_status     review_status not null default '未審査',
  flags             text[] not null default '{}',
  -- 集計・メタ
  views             integer not null default 0,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
create index postings_clinic_idx on postings(clinic_id);
create index postings_status_idx on postings(status);

-- =====================================================================
-- seeker_profiles : 求職者プロフィール(profiles と 1:1)
-- =====================================================================
create table seeker_profiles (
  id             uuid primary key references profiles(id) on delete cascade,
  name           text,
  kana           text,
  age            integer,
  area           text,
  headline       text,
  status         text,               -- 未経験/経験ありなどの状況
  want_role      text[] not null default '{}',
  want_employ    text,
  want_area      text,
  qualifications text[] not null default '{}',
  pr             text,
  avatar_color   text default '#9c5f6e',
  source         text,               -- 流入経路(Instagram/LINE広告 等)
  verified       boolean not null default false,
  line_user_id   text unique,        -- LINEログイン連携
  completion     integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table career_items (
  id          uuid primary key default gen_random_uuid(),
  seeker_id   uuid not null references seeker_profiles(id) on delete cascade,
  period      text,
  title       text,
  description text,
  sort_order  integer not null default 0
);
create index career_items_seeker_idx on career_items(seeker_id);

-- 応募書類(実体は Storage。ここはメタデータ)
create table documents (
  id           uuid primary key default gen_random_uuid(),
  seeker_id    uuid not null references seeker_profiles(id) on delete cascade,
  bucket       text not null default 'documents',
  path         text not null,        -- storage object のキー
  filename     text,
  size_bytes   bigint,
  content_type text,
  created_at   timestamptz not null default now()
);
create index documents_seeker_idx on documents(seeker_id);

-- =====================================================================
-- applications : 応募(求職者 → 求人票)
-- =====================================================================
create table applications (
  id           uuid primary key default gen_random_uuid(),
  posting_id   uuid not null references postings(id) on delete cascade,
  seeker_id    uuid not null references seeker_profiles(id) on delete cascade,
  stage        application_stage not null default 'new',
  match        integer,
  interview_at text,                  -- 面談日時(表示用文字列)
  summary      text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (posting_id, seeker_id)
);
create index applications_posting_idx on applications(posting_id);
create index applications_seeker_idx on applications(seeker_id);

-- 保存した求人
create table saved_jobs (
  seeker_id  uuid not null references seeker_profiles(id) on delete cascade,
  posting_id uuid not null references postings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (seeker_id, posting_id)
);

-- =====================================================================
-- メッセージ(クリニック ↔ 求職者)
-- =====================================================================
create table message_threads (
  id             uuid primary key default gen_random_uuid(),
  application_id uuid references applications(id) on delete set null,
  clinic_id      uuid not null references clinics(id) on delete cascade,
  seeker_id      uuid not null references seeker_profiles(id) on delete cascade,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  unique (application_id)
);
create index message_threads_clinic_idx on message_threads(clinic_id);
create index message_threads_seeker_idx on message_threads(seeker_id);

create table messages (
  id          uuid primary key default gen_random_uuid(),
  thread_id   uuid not null references message_threads(id) on delete cascade,
  sender      sender_role not null,
  sender_id   uuid references profiles(id) on delete set null,
  body        text not null,
  action      text,                   -- 'schedule' 等
  created_at  timestamptz not null default now()
);
create index messages_thread_idx on messages(thread_id);

-- =====================================================================
-- 運営(admin) : 請求・アクティビティ
-- =====================================================================
create table invoices (
  id         uuid primary key default gen_random_uuid(),
  clinic_id  uuid not null references clinics(id) on delete cascade,
  amount     integer not null,        -- 万円
  issued_on  text,
  due_on     text,
  status     text not null default '請求中',
  created_at timestamptz not null default now()
);
create index invoices_clinic_idx on invoices(clinic_id);

create table activity_log (
  id         uuid primary key default gen_random_uuid(),
  icon       text,
  color      text,
  text       text not null,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- updated_at 自動更新トリガ
-- =====================================================================
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_profiles_updated       before update on profiles       for each row execute function set_updated_at();
create trigger trg_clinics_updated        before update on clinics        for each row execute function set_updated_at();
create trigger trg_postings_updated       before update on postings       for each row execute function set_updated_at();
create trigger trg_seeker_updated         before update on seeker_profiles for each row execute function set_updated_at();
create trigger trg_applications_updated   before update on applications   for each row execute function set_updated_at();
create trigger trg_threads_updated        before update on message_threads for each row execute function set_updated_at();

-- =====================================================================
-- 新規 auth ユーザー作成時に profiles を自動生成
--   raw_user_meta_data.role に 'seeker'/'clinic'/'admin' を入れておくとそのロールで作成。
-- =====================================================================
create or replace function handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  meta_role user_role;
begin
  begin
    meta_role := coalesce((new.raw_user_meta_data->>'role')::user_role, 'seeker');
  exception when others then
    meta_role := 'seeker';
  end;

  insert into public.profiles (id, role, display_name)
  values (new.id, meta_role, new.raw_user_meta_data->>'display_name')
  on conflict (id) do nothing;

  -- 求職者なら空の seeker_profiles も用意
  if meta_role = 'seeker' then
    insert into public.seeker_profiles (id, name)
    values (new.id, new.raw_user_meta_data->>'display_name')
    on conflict (id) do nothing;
  end if;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- =====================================================================
-- RLS ヘルパー(SECURITY DEFINER で再帰を回避)
-- =====================================================================
create or replace function auth_role()
returns user_role language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function is_clinic_member(target_clinic uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.clinic_members
    where clinic_id = target_clinic and profile_id = auth.uid()
  );
$$;

-- クリニックが「自院の求人に応募した求職者」を閲覧できるか
create or replace function clinic_can_view_seeker(target_seeker uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from public.applications a
    join public.postings p on p.id = a.posting_id
    join public.clinic_members cm on cm.clinic_id = p.clinic_id
    where a.seeker_id = target_seeker and cm.profile_id = auth.uid()
  );
$$;

-- =====================================================================
-- RLS 有効化
-- =====================================================================
alter table profiles        enable row level security;
alter table clinics         enable row level security;
alter table clinic_members  enable row level security;
alter table postings        enable row level security;
alter table seeker_profiles enable row level security;
alter table career_items    enable row level security;
alter table documents       enable row level security;
alter table applications    enable row level security;
alter table saved_jobs      enable row level security;
alter table message_threads enable row level security;
alter table messages        enable row level security;
alter table invoices        enable row level security;
alter table activity_log    enable row level security;

-- ---- profiles ----
create policy profiles_self_select on profiles for select using (id = auth.uid() or is_admin());
create policy profiles_self_update on profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_admin_all   on profiles for all using (is_admin()) with check (is_admin());

-- ---- clinics : 一覧に必要なので閲覧は公開。編集はメンバー/運営。 ----
create policy clinics_public_read on clinics for select using (true);
create policy clinics_member_write on clinics for update
  using (is_clinic_member(id) or is_admin()) with check (is_clinic_member(id) or is_admin());
create policy clinics_admin_insert on clinics for insert with check (is_admin());
create policy clinics_admin_delete on clinics for delete using (is_admin());

-- ---- clinic_members ----
create policy clinic_members_read on clinic_members for select
  using (profile_id = auth.uid() or is_clinic_member(clinic_id) or is_admin());
create policy clinic_members_admin_write on clinic_members for all
  using (is_admin()) with check (is_admin());

-- ---- postings : 公開中は誰でも閲覧。自院分はメンバーが全操作。運営は全件。 ----
create policy postings_public_read on postings for select
  using (status = '公開中' or is_clinic_member(clinic_id) or is_admin());
create policy postings_member_insert on postings for insert
  with check (is_clinic_member(clinic_id) or is_admin());
create policy postings_member_update on postings for update
  using (is_clinic_member(clinic_id) or is_admin())
  with check (is_clinic_member(clinic_id) or is_admin());
create policy postings_member_delete on postings for delete
  using (is_clinic_member(clinic_id) or is_admin());

-- ---- seeker_profiles : 本人 + 応募先クリニック + 運営 ----
create policy seeker_self_all on seeker_profiles for all
  using (id = auth.uid()) with check (id = auth.uid());
create policy seeker_clinic_read on seeker_profiles for select
  using (id = auth.uid() or clinic_can_view_seeker(id) or is_admin());

-- ---- career_items ----
create policy career_self_all on career_items for all
  using (seeker_id = auth.uid()) with check (seeker_id = auth.uid());
create policy career_clinic_read on career_items for select
  using (seeker_id = auth.uid() or clinic_can_view_seeker(seeker_id) or is_admin());

-- ---- documents ----
create policy documents_self_all on documents for all
  using (seeker_id = auth.uid()) with check (seeker_id = auth.uid());
create policy documents_clinic_read on documents for select
  using (seeker_id = auth.uid() or clinic_can_view_seeker(seeker_id) or is_admin());

-- ---- applications : 求職者本人 + 応募先クリニックメンバー + 運営 ----
create policy applications_seeker_all on applications for all
  using (seeker_id = auth.uid()) with check (seeker_id = auth.uid());
create policy applications_clinic_read on applications for select
  using (
    seeker_id = auth.uid()
    or is_admin()
    or exists (
      select 1 from postings p join clinic_members cm on cm.clinic_id = p.clinic_id
      where p.id = applications.posting_id and cm.profile_id = auth.uid()
    )
  );
create policy applications_clinic_update on applications for update
  using (
    is_admin()
    or exists (
      select 1 from postings p join clinic_members cm on cm.clinic_id = p.clinic_id
      where p.id = applications.posting_id and cm.profile_id = auth.uid()
    )
  );

-- ---- saved_jobs : 本人のみ ----
create policy saved_self_all on saved_jobs for all
  using (seeker_id = auth.uid()) with check (seeker_id = auth.uid());

-- ---- message_threads : 参加者(求職者本人 or クリニックメンバー) + 運営 ----
create policy threads_participants_read on message_threads for select
  using (seeker_id = auth.uid() or is_clinic_member(clinic_id) or is_admin());
create policy threads_participants_write on message_threads for all
  using (seeker_id = auth.uid() or is_clinic_member(clinic_id) or is_admin())
  with check (seeker_id = auth.uid() or is_clinic_member(clinic_id) or is_admin());

-- ---- messages : スレッド参加者のみ ----
create policy messages_participants_read on messages for select
  using (exists (
    select 1 from message_threads t
    where t.id = messages.thread_id
      and (t.seeker_id = auth.uid() or is_clinic_member(t.clinic_id) or is_admin())
  ));
create policy messages_participants_insert on messages for insert
  with check (exists (
    select 1 from message_threads t
    where t.id = messages.thread_id
      and (t.seeker_id = auth.uid() or is_clinic_member(t.clinic_id) or is_admin())
  ));

-- ---- invoices : 自院メンバー閲覧 + 運営全操作 ----
create policy invoices_clinic_read on invoices for select
  using (is_clinic_member(clinic_id) or is_admin());
create policy invoices_admin_write on invoices for all
  using (is_admin()) with check (is_admin());

-- ---- activity_log : 運営のみ ----
create policy activity_admin_all on activity_log for all
  using (is_admin()) with check (is_admin());
