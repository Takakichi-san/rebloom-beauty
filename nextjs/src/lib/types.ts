export type Role = "seeker" | "clinic";
export type Tab = "search" | "messages" | "profile" | "home" | "postings" | "applicants" | "company";
export type Stage = "new" | "review" | "passed";
export type PostingStatus = "公開中" | "下書き";

export interface Clinic {
  name: string;
  area: string;
  line: string;
  color: string;
}

export interface Job {
  id: string;
  clinic: string;
  title: string;
  role: string;
  employ: string;
  salary: string;
  salaryNum: number;
  tags: string[];
  featured: boolean;
  inexperienced: boolean;
  popular: number;
  posted: string;
  summary: string;
  points: string[];
  detail: string;
  require: string;
  welcome: string;
  hours: string;
  holiday: string;
  benefit: string[];
  isNew?: boolean;
}

export interface Posting {
  id: string;
  title: string;
  role: string;
  employ: string;
  status: PostingStatus;
  salaryType: string;
  salaryMin: number;
  salaryMax: number;
  applicants: number;
  views: number;
  posted: string;
  tags: string[];
  inexperienced?: boolean;
  featured?: boolean;
  summary: string;
  points: string[];
  detail: string;
  detailScope: string;
  require: string;
  welcome: string;
  workplace: string;
  workplaceScope: string;
  hours: string;
  breakTime: string;
  overtime: string;
  holiday: string;
  insurance: string[];
  allowance: string;
  smoking: string;
  contractType?: string;
  renewalRule?: string;
  probationHas?: string;
  probationTerm?: string;
  salaryScope?: string;
  fixedOvertimeHas?: string;
  fixedOvertime?: string;
  hourly?: string;
}

export interface Applicant {
  id: string;
  name: string;
  age: number;
  headline: string;
  role: string;
  stage: Stage;
  inexperienced: boolean;
  applied: string;
  match: number;
  avatar: string;
  interview: string | null;
  summary: string;
}

export interface Message {
  from: "clinic" | "me";
  time: string;
  text: string;
  action?: "schedule";
}

export interface CareerItem {
  period: string;
  title: string;
  desc: string;
}

export interface UserProfile {
  name: string;
  kana: string;
  age: number;
  area: string;
  headline: string;
  status: string;
  wantRole: string[];
  wantEmploy: string;
  wantArea: string;
  qualifications: string[];
  career: CareerItem[];
  pr: string;
  completion: number;
}
