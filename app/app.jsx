// ===== BIEN — アプリシェル =====
const { useState: useStateApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#D9886C",
  "serif": "'Noto Serif JP', serif",
  "radius": 1,
  "showMatch": true
}/*EDITMODE-END*/;

const SERIF_OPTIONS = {
  "'Noto Serif JP', serif": "Noto Serif JP（明朝・凛とした）",
  "'Shippori Mincho', serif": "Shippori Mincho（明朝・繊細）",
  "'Cormorant Garamond', serif": "Cormorant（欧文セリフ）",
  "'Noto Sans JP', sans-serif": "Noto Sans（ゴシック）",
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [role, setRole] = useStateApp("seeker"); // seeker | clinic
  const [tab, setTab] = useStateApp("search");
  const [job, setJob] = useStateApp(null);
  const [saved, setSaved] = useStateApp(["j2"]);
  const [applied, setApplied] = useStateApp([]);
  const [toast, setToast] = useStateApp(null);
  const [postings, setPostings] = useStateApp(() => window.MY_POSTINGS);

  // 公開中の求人票を求職者側の求人リストにマージ（ルミエールは求人管理がソース）
  const livePostings = postings.filter(p => p.status === "公開中").map(window.postingToJob);
  const mergedJobs = [...livePostings, ...JOBS.filter(j => j.clinic !== "lumiere")];

  // tweak → CSS変数
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--primary", t.accent);
    r.style.setProperty("--primary-deep", `color-mix(in oklab, ${t.accent} 72%, #2a1a20)`);
    r.style.setProperty("--primary-soft", `color-mix(in oklab, ${t.accent} 13%, #fff)`);
    r.style.setProperty("--serif", t.serif);
    r.style.setProperty("--card-radius", `${10 * t.radius}px`);
  }, [t]);

  const onSave = (id) => setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const onApply = (j) => { setApplied(a => [...a, j.id]); setToast(`「${CLINICS[j.clinic].name}」に応募しました`); setTimeout(() => setToast(null), 3200); };
  const openJob = (j) => { setJob(j); window.scrollTo(0, 0); };

  const seekerTabs = [["search", "Jobs", "求人を探す"], ["messages", "Message", "メッセージ"], ["profile", "Mypage", "マイページ"]];
  const clinicTabs = [["home", "Home", "ホーム"], ["postings", "Jobs", "求人管理"], ["applicants", "Candidates", "応募者管理"], ["messages", "Message", "メッセージ"], ["company", "Company", "クリニック情報"]];
  const tabs = role === "seeker" ? seekerTabs : clinicTabs;

  // ロール切替時にタブを初期化
  const switchRole = (r) => { setRole(r); setTab(r === "seeker" ? "search" : "home"); setJob(null); };

  let content;
  if (role === "seeker") {
    if (tab === "search") content = job
      ? <JobDetail job={job} onBack={() => setJob(null)} onApply={onApply} applied={applied} saved={saved} onSave={onSave} />
      : <SearchScreen jobs={mergedJobs} onOpen={openJob} saved={saved} onSave={onSave} onApply={onApply} />;
    else if (tab === "messages") content = <MessagesScreen asClinic={false} />;
    else content = <ProfileScreen />;
  } else {
    if (tab === "home") content = <ClinicHome postings={postings} applicants={APPLICANTS} onGoto={(t) => { setTab(t); setJob(null); }} />;
    else if (tab === "postings") content = <PostingsScreen items={postings} setItems={setPostings} />;
    else if (tab === "applicants") content = <ApplicantsScreen onMessage={() => setTab("messages")} onCreate={() => setTab("postings")} />;
    else if (tab === "company") content = <CompanyScreen />;
    else content = <MessagesScreen asClinic={true} />;
  }

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* ヘッダー */}
      <header style={{ position: "sticky", top: 0, zIndex: 40, background: "color-mix(in oklab, var(--surface) 88%, transparent)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1140, margin: "0 auto", padding: "0 28px", height: 66, display: "flex", alignItems: "center", gap: 30 }}>
          <Logo />
          <nav style={{ display: "flex", gap: 22, marginLeft: 18 }}>
            {tabs.map(([id, label, jp]) => {
              const on = tab === id;
              return (
                <button key={id} onClick={() => { setTab(id); setJob(null); }} style={{
                  border: "none", background: "transparent", cursor: "pointer", padding: "6px 2px", borderRadius: 0, fontFamily: "var(--display)",
                  fontSize: 17, fontWeight: 500, color: on ? "var(--primary)" : "var(--ink-2)", display: "flex", alignItems: "center", gap: 7, position: "relative",
                  letterSpacing: "0.18em", whiteSpace: "nowrap", borderBottom: on ? "1px solid var(--primary)" : "1px solid transparent",
                }}>
                  {label}
                  {id === "messages" && role === "seeker" && <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--primary)" }} />}
                </button>
              );
            })}
          </nav>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 14 }}>
            {/* ロール切替 */}
            <div style={{ display: "flex", background: "var(--surface-2)", borderRadius: 999, padding: 4, gap: 2 }}>
              {[["seeker", "求職者"], ["clinic", "クリニック"]].map(([r, l]) => (
                <button key={r} onClick={() => switchRole(r)} style={{
                  border: "none", cursor: "pointer", padding: "7px 15px", borderRadius: 999, fontSize: 13, fontWeight: 600, fontFamily: "var(--sans)", whiteSpace: "nowrap",
                  background: role === r ? "var(--surface)" : "transparent", color: role === r ? "var(--ink)" : "var(--muted)",
                  boxShadow: role === r ? "0 1px 4px rgba(40,20,30,.12)" : "none",
                }}>{l}</button>
              ))}
            </div>
            <button style={{ border: "none", background: "transparent", cursor: "pointer", position: "relative", color: "var(--ink-2)", padding: 4 }}>
              <Icon name="bell" size={20} />
              <span style={{ position: "absolute", top: 2, right: 2, width: 7, height: 7, borderRadius: "50%", background: "var(--primary)" }} />
            </button>
            <Avatar name={role === "seeker" ? "佐藤 美咲" : "ル"} color={role === "seeker" ? "#9c5f6e" : "#9c5f6e"} size={34} />
          </div>
        </div>
        {/* ロールコンテキスト帯 */}
        <div style={{ background: role === "clinic" ? "color-mix(in oklab, var(--primary) 8%, var(--bg))" : "transparent", borderBottom: role === "clinic" ? "1px solid var(--line)" : "none" }}>
          {role === "clinic" && (
            <div style={{ maxWidth: 1140, margin: "0 auto", padding: "8px 28px", fontSize: 12.5, color: "var(--primary-deep)", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="badge" size={14} />ルミエール美容クリニック 銀座院 として表示中（採用管理画面）
            </div>
          )}
        </div>
      </header>

      <main style={{ maxWidth: 1140, margin: "0 auto", padding: "32px 28px 60px" }}>{content}</main>

      {/* トースト */}
      {toast && (
        <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: "var(--ink)", color: "#fff", padding: "13px 22px", borderRadius: 999, fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 10, zIndex: 60, boxShadow: "0 16px 40px -16px rgba(0,0,0,.5)", animation: "slideUp .3s ease" }}>
          <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="check" size={13} color="#fff" stroke={2.5} /></span>
          {toast}
        </div>
      )}

      {/* Tweaks */}
      <TweaksPanel>
        <TweakSection label="アクセントカラー" />
        <TweakColor label="CTA" value={t.accent}
          options={["#D9886C", "#C2705A", "#B98A7A", "#41C9B4", "#2C2C2A"]}
          onChange={v => setTweak("accent", v)} />
        <TweakSection label="タイポグラフィ" />
        <TweakSelect label="見出し書体" value={t.serif}
          options={Object.keys(SERIF_OPTIONS).map(k => ({ value: k, label: SERIF_OPTIONS[k] }))}
          onChange={v => setTweak("serif", v)} />
        <TweakSection label="形状" />
        <TweakSlider label="角丸" value={t.radius} min={0} max={2} step={0.1} unit="x"
          onChange={v => setTweak("radius", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
