"use client";
import { Header } from "@/components/layout/Header";
import { SearchScreen } from "@/components/seeker/SearchScreen";
import { JobDetail } from "@/components/seeker/JobDetail";
import { ProfileScreen } from "@/components/seeker/ProfileScreen";
import { MessagesScreen } from "@/components/shared/MessagesScreen";
import { ClinicHome } from "@/components/clinic/ClinicHome";
import { PostingsScreen } from "@/components/clinic/PostingsScreen";
import { ApplicantsScreen } from "@/components/clinic/ApplicantsScreen";
import { CompanyScreen } from "@/components/clinic/CompanyScreen";
import { AdminConsole } from "@/components/admin/AdminConsole";
import { useAppStore } from "@/store/useAppStore";
import { JOBS, postingToJob } from "@/lib/data";

export default function Home() {
  const { role, tab, selectedJob, postings, toast } = useAppStore();

  // 運営コンソールは全画面レイアウト
  if (role === "admin") {
    return <AdminConsole />;
  }

  const livePostings = postings.filter(p => p.status === "公開中").map(postingToJob);
  const mergedJobs = [...livePostings, ...JOBS.filter(j => j.clinic !== "lumiere")];

  let content: React.ReactNode;
  if (role === "seeker") {
    if (tab === "search") content = selectedJob ? <JobDetail job={selectedJob} /> : <SearchScreen jobs={mergedJobs} />;
    else if (tab === "messages") content = <MessagesScreen asClinic={false} />;
    else content = <ProfileScreen />;
  } else {
    if (tab === "home") content = <ClinicHome />;
    else if (tab === "postings") content = <PostingsScreen />;
    else if (tab === "applicants") content = <ApplicantsScreen />;
    else if (tab === "company") content = <CompanyScreen />;
    else content = <MessagesScreen asClinic={true} />;
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Header />
      <main style={{ maxWidth: 1140, margin: "0 auto", padding: "32px 28px 60px" }}>
        {content}
      </main>
      {toast && (
        <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: "var(--ink)", color: "#fff", padding: "13px 22px", borderRadius: 999, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 10, zIndex: 60, boxShadow: "0 16px 40px -16px rgba(0,0,0,.5)", animation: "slideUp .3s ease", whiteSpace: "nowrap" }}>
          {toast}
        </div>
      )}
    </div>
  );
}
