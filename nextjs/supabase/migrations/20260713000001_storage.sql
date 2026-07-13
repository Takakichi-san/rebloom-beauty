-- Storage バケットとポリシー
-- documents : 応募書類(非公開)。オブジェクトキーは `<auth.uid()>/<filename>` の規約。
-- avatars   : プロフィール画像(公開)。

insert into storage.buckets (id, name, public)
values
  ('documents', 'documents', false),
  ('avatars',   'avatars',   true)
on conflict (id) do nothing;

-- ---- documents(非公開) ----
-- 求職者は自分のフォルダ(先頭パス = uid)にアップロード/参照/削除できる
create policy "documents owner manage"
  on storage.objects for all
  using (
    bucket_id = 'documents'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'documents'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- 応募先クリニックは応募者の書類を参照できる(フォルダ名 = 求職者 uid)
create policy "documents clinic read"
  on storage.objects for select
  using (
    bucket_id = 'documents'
    and public.clinic_can_view_seeker(((storage.foldername(name))[1])::uuid)
  );

-- 運営は全書類を参照できる
create policy "documents admin read"
  on storage.objects for select
  using (bucket_id = 'documents' and public.is_admin());

-- ---- avatars(公開) ----
create policy "avatars public read"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "avatars owner write"
  on storage.objects for insert
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars owner update"
  on storage.objects for update
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
