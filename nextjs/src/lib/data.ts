import type { Clinic, Job, Posting, Applicant, Message, UserProfile } from "./types";

export const CLINICS: Record<string, Clinic> = {
  lumiere: { name: "ルミエール美容クリニック 銀座院", area: "東京都 中央区", line: "JR有楽町駅 徒歩3分", color: "#9c5f6e" },
  aoyama:  { name: "青山スキンケアクリニック", area: "東京都 港区", line: "東京メトロ表参道駅 徒歩2分", color: "#7a6e9c" },
  shinjuku:{ name: "新宿ビューティ皮膚科", area: "東京都 新宿区", line: "JR新宿駅 徒歩5分", color: "#5f8a9c" },
  umeda:   { name: "梅田エステティック クリニック", area: "大阪府 大阪市北区", line: "阪急梅田駅 徒歩4分", color: "#9c8a5f" },
};

export const JOBS: Job[] = [
  {
    id: "j1", clinic: "lumiere",
    title: "美容カウンセラー（受付・施術カウンセリング）",
    role: "カウンセラー", employ: "正社員", salary: "月給 28万円〜45万円", salaryNum: 28,
    tags: ["未経験歓迎", "研修充実", "賞与年2回", "完全週休2日"], featured: true,
    inexperienced: true, popular: 142, posted: "2日前",
    summary: "お客様一人ひとりの「なりたい」に寄り添う、美容カウンセラーを募集します。接客経験を活かして美容業界デビューしませんか。",
    points: ["美容の知識は入社後の研修でしっかり習得できます", "インセンティブ制度あり・頑張りが評価されます", "産休育休の取得実績多数、長く働ける環境です"],
    detail: "来院されたお客様へのカウンセリング、施術プランのご提案、予約管理、簡単な受付業務をお任せします。先輩カウンセラーがマンツーマンで指導するため、未経験の方でも安心してスタートできます。",
    require: "高卒以上／接客・販売経験のある方歓迎（美容業界未経験OK）", welcome: "美容・コスメが好きな方、人と話すことが好きな方",
    hours: "10:00〜19:00（実働8時間・休憩1時間）", holiday: "完全週休2日制（シフト制）、年末年始、有給休暇",
    benefit: ["社会保険完備", "交通費全額支給", "社員割引（施術・化粧品）", "資格取得支援", "制服貸与"],
  },
  {
    id: "j2", clinic: "aoyama",
    title: "美容看護師（オペ・施術アシスタント）",
    role: "看護師", employ: "正社員", salary: "月給 35万円〜55万円", salaryNum: 35,
    tags: ["看護師資格必須", "高収入", "日勤のみ", "夜勤なし"], featured: true,
    inexperienced: false, popular: 98, posted: "今日",
    summary: "夜勤なし・日勤のみ。美容医療の最前線で、看護師としてのキャリアを磨きませんか。クリニック未経験の方も歓迎です。",
    points: ["夜勤・オンコールなしでワークライフバランス良好", "美容医療の専門知識・技術が身につきます", "前職給与を考慮、経験者は優遇します"],
    detail: "医師の診療補助、レーザー・注入施術のアシスタント、点滴・採血、施術前後のケアをお任せします。",
    require: "正看護師または准看護師の資格をお持ちの方", welcome: "美容医療に興味のある方、接遇を大切にできる方",
    hours: "9:30〜18:30（実働8時間・休憩1時間）", holiday: "週休2日制、夏季休暇、年末年始、有給休暇",
    benefit: ["社会保険完備", "交通費全額支給", "社員割引", "学会・セミナー参加支援", "退職金制度"],
  },
  {
    id: "j3", clinic: "shinjuku",
    title: "受付スタッフ（美容皮膚科・未経験OK）",
    role: "受付", employ: "正社員", salary: "月給 24万円〜32万円", salaryNum: 24,
    tags: ["未経験歓迎", "20代活躍", "土日休み相談可"], featured: false,
    inexperienced: true, popular: 67, posted: "4日前",
    summary: "美容皮膚科の顔となる受付スタッフ。明るい笑顔でお客様をお迎えする、やりがいのあるお仕事です。",
    points: ["20代スタッフが多く活気のある職場です", "美容のプロとして知識が身につきます", "頑張り次第でリーダー・店長へのキャリアアップも"],
    detail: "受付・会計、予約管理、電話対応、カルテ準備、院内環境の整備などをお任せします。",
    require: "高卒以上／PCの基本操作ができる方", welcome: "美容に興味がある方、笑顔で接客できる方",
    hours: "10:00〜19:00（シフト制・実働8時間）", holiday: "週休2日制（シフト制）、有給休暇",
    benefit: ["社会保険完備", "交通費支給", "社員割引", "制服貸与"],
  },
  {
    id: "j4", clinic: "umeda",
    title: "エステティシャン（フェイシャル・痩身）",
    role: "エステ", employ: "正社員", salary: "月給 26万円〜40万円", salaryNum: 26,
    tags: ["経験者優遇", "未経験相談可", "インセンティブ"], featured: false,
    inexperienced: true, popular: 54, posted: "1週間前",
    summary: "確かな技術でお客様の美をサポートするエステティシャン。経験者はもちろん、未経験から美のプロを目指す方も歓迎します。",
    points: ["技術研修制度が充実、未経験でも安心", "指名・売上インセンティブで収入アップ", "美容機器・最新技術に触れられます"],
    detail: "フェイシャル・ボディトリートメント、痩身施術、お客様へのカウンセリングとアフターフォローをお任せします。",
    require: "高卒以上（エステ経験者優遇・未経験応相談）", welcome: "美容・健康に関心のある方、手に職をつけたい方",
    hours: "11:00〜20:00（実働8時間・休憩1時間）", holiday: "週休2日制、有給休暇、慶弔休暇",
    benefit: ["社会保険完備", "交通費支給", "社員割引", "技術研修制度"],
  },
];

export const MY_POSTINGS: Posting[] = [
  {
    id: "p1", title: "美容カウンセラー（受付・施術カウンセリング）", role: "カウンセラー", employ: "正社員",
    status: "公開中", salaryType: "月給", salaryMin: 28, salaryMax: 45, applicants: 6, views: 1240, posted: "2026.05.30",
    tags: ["未経験歓迎", "研修充実", "賞与年2回", "完全週休2日"], inexperienced: true, featured: true,
    summary: "お客様一人ひとりの「なりたい」に寄り添う、美容カウンセラーを募集します。",
    points: ["美容の知識は入社後の研修でしっかり習得できます", "インセンティブ制度あり・頑張りが評価されます", "産休育休の取得実績多数、長く働ける環境です"],
    detail: "来院されたお客様へのカウンセリング、施術プランのご提案、予約管理、受付業務をお任せします。",
    detailScope: "変更なし（採用時の業務に限る）", require: "高卒以上／接客・販売経験のある方歓迎", welcome: "美容・コスメが好きな方",
    workplace: "東京都中央区銀座6-10-1 ルミエールビル5F", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "10:00〜19:00", breakTime: "60分", overtime: "あり（月平均10時間程度）",
    holiday: "完全週休2日制（シフト制）、年末年始、有給休暇",
    insurance: ["健康保険", "厚生年金", "雇用保険", "労災保険"], allowance: "交通費全額支給、社員割引、資格取得支援", smoking: "屋内全面禁煙",
    contractType: "無期雇用（期間の定めなし）", probationHas: "あり", probationTerm: "3ヶ月（同条件）",
    fixedOvertimeHas: "なし", fixedOvertime: "",
  },
  {
    id: "p2", title: "美容看護師（オペ・施術アシスタント）", role: "看護師", employ: "正社員",
    status: "公開中", salaryType: "月給", salaryMin: 35, salaryMax: 55, applicants: 3, views: 880, posted: "2026.06.01",
    tags: ["看護師資格必須", "日勤のみ", "夜勤なし", "高収入"], inexperienced: false,
    summary: "夜勤なし・日勤のみ。美容医療の最前線で、看護師としてのキャリアを磨きませんか。",
    points: ["夜勤・オンコールなしでワークライフバランス良好", "美容医療の専門知識・技術が身につきます", "前職給与を考慮、経験者は優遇します"],
    detail: "医師の診療補助、レーザー・注入施術のアシスタント、点滴・採血、施術前後のケアをお任せします。",
    detailScope: "変更なし（採用時の業務に限る）", require: "正看護師または准看護師の資格をお持ちの方", welcome: "美容医療に興味のある方",
    workplace: "東京都中央区銀座6-10-1 ルミエールビル5F", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "9:30〜18:30", breakTime: "60分", overtime: "あり（月平均5時間程度）",
    holiday: "週休2日制、夏季休暇、年末年始、有給休暇",
    insurance: ["健康保険", "厚生年金", "雇用保険", "労災保険"], allowance: "交通費全額支給、社員割引、学会参加支援、退職金制度", smoking: "屋内全面禁煙",
    contractType: "無期雇用（期間の定めなし）", probationHas: "あり", probationTerm: "3ヶ月（同条件）",
    fixedOvertimeHas: "なし", fixedOvertime: "",
  },
  {
    id: "p3", title: "受付スタッフ（土日勤務できる方）", role: "受付", employ: "アルバイト・パート",
    status: "下書き", salaryType: "時給", salaryMin: 1300, salaryMax: 1600, hourly: "時給 1,300円〜1,600円",
    applicants: 0, views: 0, posted: "—",
    tags: ["未経験歓迎", "シフト制"], inexperienced: true,
    summary: "", points: ["", "", ""], detail: "", detailScope: "変更なし（採用時の業務に限る）",
    require: "", welcome: "", workplace: "", workplaceScope: "変更なし（採用時の場所に限る）",
    hours: "10:00〜19:00", breakTime: "60分", overtime: "なし", holiday: "シフト制",
    insurance: ["雇用保険", "労災保険"], allowance: "交通費支給", smoking: "屋内全面禁煙",
    contractType: "無期雇用（期間の定めなし）", probationHas: "あり", probationTerm: "",
    fixedOvertimeHas: "なし", fixedOvertime: "",
  },
];

export const APPLICANTS: Applicant[] = [
  { id: "a1", name: "佐藤 美咲", age: 26, headline: "アパレル販売4年→美容業界へ", role: "カウンセラー", stage: "new", inexperienced: true, applied: "本日", match: 92, avatar: "#9c5f6e", interview: null, summary: "接客経験4年。顧客対応とホスピタリティに強み。美容業界は未経験だが学習意欲が高い。" },
  { id: "a2", name: "田中 由奈", age: 29, headline: "アパレル店長3年の接客経験", role: "カウンセラー", stage: "new", inexperienced: true, applied: "本日", match: 88, avatar: "#7a6e9c", interview: null, summary: "店長としてスタッフマネジメント経験あり。売上管理・教育に強み。" },
  { id: "a3", name: "鈴木 彩花", age: 24, headline: "美容部員2年・コスメ知識豊富", role: "カウンセラー", stage: "review", inexperienced: false, applied: "昨日", match: 95, avatar: "#5f8a9c", interview: null, summary: "化粧品販売の経験あり。美容知識とカウンセリングスキルを兼備。" },
  { id: "a4", name: "高橋 真理", age: 31, headline: "正看護師・病棟5年→美容へ", role: "看護師", stage: "review", inexperienced: true, applied: "2日前", match: 90, avatar: "#9c8a5f", interview: null, summary: "正看護師資格保有。病棟経験5年。美容医療は未経験だが転向希望。" },
  { id: "a5", name: "伊藤 さくら", age: 27, headline: "エステ経験3年・指名多数", role: "エステ", stage: "passed", inexperienced: false, applied: "3日前", match: 86, avatar: "#9c5f6e", interview: "6/5（金） 14:00", summary: "フェイシャル・痩身の技術経験豊富。指名顧客を多数保有。" },
  { id: "a6", name: "渡辺 七海", age: 23, headline: "美容専門学校卒・新卒", role: "受付", stage: "passed", inexperienced: true, applied: "4日前", match: 78, avatar: "#7a6e9c", interview: "6/6（土） 11:00", summary: "美容専門学校卒業。基礎知識あり、ポテンシャル採用候補。" },
];

export const THREAD: Message[] = [
  { from: "clinic", time: "10:24", text: "佐藤様、この度はルミエール美容クリニックへご応募いただきありがとうございます。採用担当の山田です。" },
  { from: "clinic", time: "10:24", text: "ご経歴を拝見しました。接客経験が豊富で、当院の求める人物像にとてもマッチしていると感じております。" },
  { from: "me", time: "10:31", text: "ご連絡ありがとうございます。美容業界は未経験ですが、これまでの接客経験を活かして挑戦したいと考えております。" },
  { from: "clinic", time: "10:38", text: "未経験でも研修制度が充実しておりますのでご安心ください。よろしければ一度、オンラインで面談の機会をいただけますか？" },
  { from: "clinic", time: "10:38", text: "下記より面談希望日時をお選びください。", action: "schedule" },
];

export const ME: UserProfile = {
  name: "佐藤 美咲", kana: "さとう みさき", age: 26, area: "東京都 世田谷区",
  headline: "アパレル販売 4年 → 美容業界へ挑戦したい",
  status: "美容業界は未経験 / 接客経験あり",
  wantRole: ["カウンセラー", "受付"], wantEmploy: "正社員", wantArea: "東京都",
  qualifications: ["普通自動車免許", "日商簿記3級"],
  career: [
    { period: "2022.04 - 現在", title: "アパレルブランド 販売スタッフ", desc: "店頭接客・顧客管理・売上管理。月間個人売上目標を12ヶ月連続達成。" },
    { period: "2020.04 - 2022.03", title: "カフェ ホールスタッフ", desc: "接客・レジ・新人教育を担当。" },
  ],
  pr: "接客を通じてお客様の「嬉しい」をつくることにやりがいを感じてきました。美容を通じて一人ひとりの自信を支えるカウンセラーになりたいと考えています。",
  completion: 85,
};

export const STAGES = [
  { id: "new" as const, label: "新規応募", color: "#9c5f6e" },
  { id: "review" as const, label: "書類選考中", color: "#7a6e9c" },
  { id: "passed" as const, label: "書類通過・面談へ", color: "#3f7a5e" },
];

export function postingToJob(p: Posting): Job {
  const salary = p.hourly ? p.hourly : `${p.salaryType || "月給"} ${p.salaryMin}万円〜${p.salaryMax}万円`;
  const insLabel = (p.insurance && p.insurance.length >= 4) ? "社会保険完備" : (p.insurance || []).join("・");
  const benefit = [insLabel, ...(p.allowance ? p.allowance.split(/[、,]/).map(s => s.trim()).filter(Boolean) : [])].filter(Boolean);
  return {
    id: p.id, clinic: "lumiere", title: p.title, role: p.role, employ: p.employ,
    salary, salaryNum: p.salaryMin || 0,
    tags: p.tags || [], featured: !!p.featured, isNew: true,
    inexperienced: (p.tags || []).includes("未経験歓迎"),
    popular: p.views ? Math.round(p.views * 0.04) : 0, posted: "新着",
    summary: p.summary || "", points: (p.points || []).filter(x => x && x.trim()),
    detail: p.detail || "", require: p.require || "", welcome: p.welcome || "",
    hours: p.hours + (p.breakTime ? `（実働・休憩${p.breakTime}）` : ""), holiday: p.holiday || "",
    benefit: benefit.length ? benefit : ["社会保険完備", "交通費支給"],
  };
}
