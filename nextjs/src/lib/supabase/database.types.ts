/**
 * Supabase スキーマの型。
 * 本番運用では `supabase gen types typescript --local > src/lib/supabase/database.types.ts`
 * で再生成できる。ここでは手書きで最初のスキーマに追従させている。
 */
export type UserRole = "seeker" | "clinic" | "admin";
export type PostingStatusDb = "公開中" | "下書き";
export type ReviewStatus = "未審査" | "要確認" | "承認" | "却下";
export type ApplicationStage = "new" | "review" | "passed";
export type SenderRole = "clinic" | "seeker";

export type ClinicRow = {
  id: string;
  slug: string | null;
  name: string;
  area: string | null;
  nearest_station: string | null;
  color: string | null;
  address: string | null;
  plan: string | null;
  status: string | null;
  mrr: number;
  cs_owner: string | null;
  joined_on: string | null;
  contract_end: string | null;
  last_active: string | null;
  health: string | null;
  created_at: string;
  updated_at: string;
}

export type PostingRow = {
  id: string;
  clinic_id: string;
  title: string;
  job_role: string | null;
  employment_type: string | null;
  status: PostingStatusDb;
  salary_type: string | null;
  salary_min: number | null;
  salary_max: number | null;
  hourly: string | null;
  salary_scope: string | null;
  tags: string[];
  inexperienced: boolean;
  featured: boolean;
  points: string[];
  summary: string | null;
  detail: string | null;
  detail_scope: string | null;
  require: string | null;
  welcome: string | null;
  workplace: string | null;
  workplace_scope: string | null;
  hours: string | null;
  break_time: string | null;
  overtime: string | null;
  holiday: string | null;
  insurance: string[];
  allowance: string | null;
  smoking: string | null;
  contract_type: string | null;
  renewal_rule: string | null;
  probation_has: string | null;
  probation_term: string | null;
  fixed_overtime_has: string | null;
  fixed_overtime: string | null;
  review_status: ReviewStatus;
  flags: string[];
  views: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export type ProfileRow = {
  id: string;
  role: UserRole;
  display_name: string | null;
  created_at: string;
  updated_at: string;
}

export type SeekerProfileRow = {
  id: string;
  name: string | null;
  kana: string | null;
  age: number | null;
  area: string | null;
  headline: string | null;
  status: string | null;
  want_role: string[];
  want_employ: string | null;
  want_area: string | null;
  qualifications: string[];
  pr: string | null;
  avatar_color: string | null;
  source: string | null;
  verified: boolean;
  line_user_id: string | null;
  completion: number;
  created_at: string;
  updated_at: string;
}

export type CareerItemRow = {
  id: string;
  seeker_id: string;
  period: string | null;
  title: string | null;
  description: string | null;
  sort_order: number;
}

export type ApplicationRow = {
  id: string;
  posting_id: string;
  seeker_id: string;
  stage: ApplicationStage;
  match: number | null;
  interview_at: string | null;
  summary: string | null;
  created_at: string;
  updated_at: string;
}

export type DocumentRow = {
  id: string;
  seeker_id: string;
  bucket: string;
  path: string;
  filename: string | null;
  size_bytes: number | null;
  content_type: string | null;
  created_at: string;
}

export type MessageThreadRow = {
  id: string;
  application_id: string | null;
  clinic_id: string;
  seeker_id: string;
  created_at: string;
  updated_at: string;
}

export type MessageRow = {
  id: string;
  thread_id: string;
  sender: SenderRole;
  sender_id: string | null;
  body: string;
  action: string | null;
  created_at: string;
}

export type InvoiceRow = {
  id: string;
  clinic_id: string;
  amount: number;
  issued_on: string | null;
  due_on: string | null;
  status: string;
  created_at: string;
}

export type ActivityRow = {
  id: string;
  icon: string | null;
  color: string | null;
  text: string;
  created_at: string;
}

type Tbl<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: Tbl<ProfileRow>;
      clinics: Tbl<ClinicRow>;
      clinic_members: Tbl<{
        clinic_id: string;
        profile_id: string;
        role_in_clinic: string;
        created_at: string;
      }>;
      postings: Tbl<PostingRow>;
      seeker_profiles: Tbl<SeekerProfileRow>;
      career_items: Tbl<CareerItemRow>;
      documents: Tbl<DocumentRow>;
      applications: Tbl<ApplicationRow>;
      saved_jobs: Tbl<{
        seeker_id: string;
        posting_id: string;
        created_at: string;
      }>;
      message_threads: Tbl<MessageThreadRow>;
      messages: Tbl<MessageRow>;
      invoices: Tbl<InvoiceRow>;
      activity_log: Tbl<ActivityRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      posting_status: PostingStatusDb;
      review_status: ReviewStatus;
      application_stage: ApplicationStage;
      sender_role: SenderRole;
    };
  };
}
