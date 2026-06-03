"use client";
import { create } from "zustand";
import type { Tab, Job, Posting, Applicant } from "@/lib/types";
type Role = "seeker" | "clinic" | "admin";
import { MY_POSTINGS, APPLICANTS } from "@/lib/data";

interface AppStore {
  role: Role;
  tab: Tab;
  selectedJob: Job | null;
  saved: string[];
  applied: string[];
  toast: string | null;
  postings: Posting[];
  applicants: Applicant[];

  setRole: (role: Role) => void;
  setTab: (tab: Tab) => void;
  setSelectedJob: (job: Job | null) => void;
  toggleSave: (id: string) => void;
  applyJob: (job: Job) => void;
  setToast: (msg: string | null) => void;
  setPostings: (postings: Posting[]) => void;
  setApplicants: (applicants: Applicant[]) => void;
  switchRole: (role: Role) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  role: "seeker",
  tab: "search",
  selectedJob: null,
  saved: ["j2"],
  applied: [],
  toast: null,
  postings: MY_POSTINGS,
  applicants: APPLICANTS,

  setRole: (role) => set({ role }),
  setTab: (tab) => set({ tab }),
  setSelectedJob: (job) => set({ selectedJob: job }),
  toggleSave: (id) =>
    set((s) => ({ saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] })),
  applyJob: (job) =>
    set((s) => {
      if (s.applied.includes(job.id)) return s;
      setTimeout(() => set({ toast: null }), 3200);
      return {
        applied: [...s.applied, job.id],
        toast: `「${job.title}」に応募しました`,
      };
    }),
  setToast: (toast) => set({ toast }),
  setPostings: (postings) => set({ postings }),
  setApplicants: (applicants) => set({ applicants }),
  switchRole: (role) => set({ role, tab: role === "seeker" ? "search" : role === "clinic" ? "home" : "search", selectedJob: null }),
}));
