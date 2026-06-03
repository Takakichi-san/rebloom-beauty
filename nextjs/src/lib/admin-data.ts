export interface AdminClient {
  id: string; name: string; area: string; color: string;
  plan: string; status: string; mrr: number; jobs: number;
  applicants: number; hires: number; cs: string; joined: string;
  contractEnd: string; lastActive: string; health: "good" | "watch" | "risk";
}

export interface AdminPipeline { stage: string; count: number; value: number; }

export interface AdminCandidate {
  id: string; name: string; age: number; role: string; area: string; color: string;
  status: string; verified: boolean; applications: number; registered: string;
  source: string; inexperienced: boolean;
}

export interface AdminModerationItem {
  id: string; clinic: string; title: string; color: string;
  submitted: string; role: string; flags: string[]; status: string; missing: number;
}

export interface AdminInvoice {
  id: string; clinic: string; amount: number; issued: string; due: string; status: string;
}

export interface AdminActivity { icon: string; color: string; text: string; time: string; }

export const ADMIN_CLIENTS: AdminClient[] = [
  { id: "cl1", name: "ルミエール美容クリニック 銀座院", area: "東京都 中央区", color: "#9c5f6e", plan: "スタンダード", status: "契約中", mrr: 12, jobs: 2, applicants: 6, hires: 1, cs: "山本 直樹", joined: "2024.11", contractEnd: "2026.11", lastActive: "本日", health: "good" },
  { id: "cl2", name: "青山スキンケアクリニック", area: "東京都 港区", color: "#7a6e9c", plan: "プレミアム", status: "契約中", mrr: 24, jobs: 3, applicants: 11, hires: 2, cs: "山本 直樹", joined: "2024.08", contractEnd: "2026.08", lastActive: "昨日", health: "good" },
  { id: "cl3", name: "新宿ビューティ皮膚科", area: "東京都 新宿区", color: "#5f8a9c", plan: "スタンダード", status: "契約中", mrr: 12, jobs: 1, applicants: 4, hires: 0, cs: "藤田 さやか", joined: "2025.01", contractEnd: "2026.07", lastActive: "3日前", health: "watch" },
  { id: "cl4", name: "梅田エステティック クリニック", area: "大阪府 大阪市北区", color: "#9c8a5f", plan: "ライト", status: "トライアル", mrr: 0, jobs: 1, applicants: 2, hires: 0, cs: "藤田 さやか", joined: "2026.05", contractEnd: "2026.06", lastActive: "本日", health: "watch" },
  { id: "cl5", name: "横浜ラ・ベル形成外科", area: "神奈川県 横浜市", color: "#6e8a5f", plan: "プレミアム", status: "契約中", mrr: 24, jobs: 4, applicants: 18, hires: 3, cs: "山本 直樹", joined: "2024.05", contractEnd: "2026.05", lastActive: "本日", health: "good" },
  { id: "cl6", name: "名古屋セントラル美容皮膚科", area: "愛知県 名古屋市", color: "#8a5f7a", plan: "スタンダード", status: "停止", mrr: 0, jobs: 0, applicants: 0, hires: 0, cs: "藤田 さやか", joined: "2023.09", contractEnd: "2026.03", lastActive: "2ヶ月前", health: "risk" },
];

export const ADMIN_PIPELINE: AdminPipeline[] = [
  { stage: "商談中", count: 8, value: 168 },
  { stage: "提案・見積", count: 5, value: 132 },
  { stage: "契約手続き", count: 3, value: 72 },
];

export const ADMIN_CANDIDATES: AdminCandidate[] = [
  { id: "u1", name: "佐藤 美咲", age: 26, role: "カウンセラー希望", area: "東京都", color: "#9c5f6e", status: "アクティブ", verified: true, applications: 3, registered: "2026.05.20", source: "Instagram", inexperienced: true },
  { id: "u2", name: "高橋 真理", age: 31, role: "看護師", area: "東京都", color: "#9c8a5f", status: "アクティブ", verified: true, applications: 2, registered: "2026.05.18", source: "リファラル", inexperienced: false },
  { id: "u3", name: "鈴木 彩花", age: 24, role: "カウンセラー希望", area: "東京都", color: "#5f8a9c", status: "選考中", verified: true, applications: 4, registered: "2026.04.30", source: "Google検索", inexperienced: false },
  { id: "u4", name: "伊藤 さくら", age: 27, role: "エステティシャン", area: "大阪府", color: "#7a6e9c", status: "内定", verified: true, applications: 5, registered: "2026.03.12", source: "LINE広告", inexperienced: false },
  { id: "u5", name: "田中 由奈", age: 29, role: "カウンセラー希望", area: "東京都", color: "#6e8a5f", status: "本人確認待ち", verified: false, applications: 0, registered: "2026.06.02", source: "Instagram", inexperienced: true },
  { id: "u6", name: "渡辺 七海", age: 23, role: "受付", area: "神奈川県", color: "#8a5f7a", status: "アクティブ", verified: true, applications: 1, registered: "2026.05.28", source: "TikTok", inexperienced: true },
  { id: "u7", name: "中村 あおい", age: 33, role: "看護師", area: "愛知県", color: "#5f7a8a", status: "休眠", verified: true, applications: 0, registered: "2025.12.05", source: "Google検索", inexperienced: false },
];

export const ADMIN_MODERATION: AdminModerationItem[] = [
  { id: "m1", clinic: "横浜ラ・ベル形成外科", title: "美容看護師（注入施術アシスタント）", color: "#6e8a5f", submitted: "本日 09:24", role: "看護師", flags: [], status: "未審査", missing: 0 },
  { id: "m2", clinic: "梅田エステティック クリニック", title: "エステティシャン（未経験歓迎）", color: "#9c8a5f", submitted: "本日 08:10", role: "エステ", flags: ["固定残業代の内訳が未記載", "受動喫煙防止措置が未選択"], status: "要確認", missing: 2 },
  { id: "m3", clinic: "青山スキンケアクリニック", title: "美容カウンセラー（銀座・表参道）", color: "#7a6e9c", submitted: "昨日 17:48", role: "カウンセラー", flags: ["就業場所の変更の範囲が未記載"], status: "要確認", missing: 1 },
  { id: "m4", clinic: "新宿ビューティ皮膚科", title: "受付スタッフ（午後のみ）", color: "#5f8a9c", submitted: "昨日 14:02", role: "受付", flags: [], status: "未審査", missing: 0 },
];

export const ADMIN_INVOICES: AdminInvoice[] = [
  { id: "in1", clinic: "横浜ラ・ベル形成外科", amount: 24, issued: "2026.06.01", due: "2026.06.30", status: "支払済" },
  { id: "in2", clinic: "青山スキンケアクリニック", amount: 24, issued: "2026.06.01", due: "2026.06.30", status: "支払済" },
  { id: "in3", clinic: "ルミエール美容クリニック 銀座院", amount: 12, issued: "2026.06.01", due: "2026.06.30", status: "請求中" },
  { id: "in4", clinic: "新宿ビューティ皮膚科", amount: 12, issued: "2026.06.01", due: "2026.06.30", status: "請求中" },
  { id: "in5", clinic: "名古屋セントラル美容皮膚科", amount: 12, issued: "2026.03.01", due: "2026.03.31", status: "未回収" },
];

export const ADMIN_ACTIVITY: AdminActivity[] = [
  { icon: "badge", color: "#3f7a5e", text: "横浜ラ・ベル形成外科 が新しい求人を公開申請", time: "10分前" },
  { icon: "check", color: "#9c5f6e", text: "伊藤 さくら さんが 梅田エステ で内定 — マッチング成立", time: "1時間前" },
  { icon: "user", color: "#7a6e9c", text: "田中 由奈 さんが新規登録（本人確認待ち）", time: "2時間前" },
  { icon: "yen", color: "#9c8a5f", text: "青山スキンケアクリニック の請求が支払済に更新", time: "4時間前" },
  { icon: "bell", color: "#c2705a", text: "名古屋セントラル美容皮膚科 の契約が解約（要フォロー）", time: "昨日" },
];
