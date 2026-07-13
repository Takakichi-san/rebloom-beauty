import type { Job, Posting } from "@/lib/types";
import type { ClinicRow, PostingRow } from "@/lib/supabase/database.types";

/** クリニック情報を埋め込んだ求職者向け求人型(静的 CLINICS マップに依存しない) */
export interface JobWithClinic extends Job {
  clinicName: string;
  clinicArea: string;
  clinicStation: string;
  clinicColor: string;
  clinicSlug: string;
}

/** 給与の表示文字列を組み立てる */
function salaryLabel(p: Pick<PostingRow, "hourly" | "salary_type" | "salary_min" | "salary_max">): string {
  if (p.hourly) return p.hourly;
  const type = p.salary_type || "月給";
  return `${type} ${p.salary_min ?? 0}万円〜${p.salary_max ?? 0}万円`;
}

/** 福利厚生ラベル(社会保険完備 + 各種手当) */
function benefitLabels(p: Pick<PostingRow, "insurance" | "allowance">): string[] {
  const insLabel =
    p.insurance && p.insurance.length >= 4 ? "社会保険完備" : (p.insurance || []).join("・");
  const allowances = p.allowance
    ? p.allowance.split(/[、,]/).map((s) => s.trim()).filter(Boolean)
    : [];
  const out = [insLabel, ...allowances].filter(Boolean);
  return out.length ? out : ["社会保険完備", "交通費支給"];
}

/** postings 行 + clinics 行 → 求職者向け求人 */
export function postingRowToJob(p: PostingRow, clinic: ClinicRow | null): JobWithClinic {
  const isNew = p.published_at
    ? Date.now() - new Date(p.published_at).getTime() < 1000 * 60 * 60 * 24 * 3
    : false;
  return {
    id: p.id,
    clinic: clinic?.slug ?? p.clinic_id,
    clinicSlug: clinic?.slug ?? p.clinic_id,
    clinicName: clinic?.name ?? "",
    clinicArea: clinic?.area ?? "",
    clinicStation: clinic?.nearest_station ?? "",
    clinicColor: clinic?.color ?? "#9c5f6e",
    title: p.title,
    role: p.job_role ?? "",
    employ: p.employment_type ?? "",
    salary: salaryLabel(p),
    salaryNum: p.salary_min ?? 0,
    tags: p.tags ?? [],
    featured: p.featured,
    inexperienced: p.inexperienced,
    popular: p.views ? Math.round(p.views * 0.04) : 0,
    posted: isNew ? "新着" : relativePosted(p.published_at),
    summary: p.summary ?? "",
    points: (p.points ?? []).filter((x) => x && x.trim()),
    detail: p.detail ?? "",
    require: p.require ?? "",
    welcome: p.welcome ?? "",
    hours: (p.hours ?? "") + (p.break_time ? `（実働・休憩${p.break_time}）` : ""),
    holiday: p.holiday ?? "",
    benefit: benefitLabels(p),
    isNew,
  };
}

/** postings 行 → クリニック管理画面の求人票 */
export function postingRowToPosting(p: PostingRow): Posting {
  return {
    id: p.id,
    title: p.title,
    role: p.job_role ?? "",
    employ: p.employment_type ?? "",
    status: p.status,
    salaryType: p.salary_type ?? "月給",
    salaryMin: p.salary_min ?? 0,
    salaryMax: p.salary_max ?? 0,
    hourly: p.hourly ?? undefined,
    applicants: 0, // 集計は applications から別途取得
    views: p.views,
    posted: p.published_at ? formatDate(p.published_at) : "—",
    tags: p.tags ?? [],
    inexperienced: p.inexperienced,
    featured: p.featured,
    summary: p.summary ?? "",
    points: p.points ?? [],
    detail: p.detail ?? "",
    detailScope: p.detail_scope ?? "",
    require: p.require ?? "",
    welcome: p.welcome ?? "",
    workplace: p.workplace ?? "",
    workplaceScope: p.workplace_scope ?? "",
    hours: p.hours ?? "",
    breakTime: p.break_time ?? "",
    overtime: p.overtime ?? "",
    holiday: p.holiday ?? "",
    insurance: p.insurance ?? [],
    allowance: p.allowance ?? "",
    smoking: p.smoking ?? "",
    contractType: p.contract_type ?? undefined,
    renewalRule: p.renewal_rule ?? undefined,
    probationHas: p.probation_has ?? undefined,
    probationTerm: p.probation_term ?? undefined,
    salaryScope: p.salary_scope ?? undefined,
    fixedOvertimeHas: p.fixed_overtime_has ?? undefined,
    fixedOvertime: p.fixed_overtime ?? undefined,
  };
}

function relativePosted(published: string | null): string {
  if (!published) return "";
  const days = Math.floor((Date.now() - new Date(published).getTime()) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "今日";
  if (days === 1) return "1日前";
  if (days < 7) return `${days}日前`;
  return `${Math.floor(days / 7)}週間前`;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}
