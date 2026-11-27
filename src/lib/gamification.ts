export interface DailyMission {
  id: string;
  title: string;
  target: number;
  progress: number;
  rewardExp: number;
  rewardCoin: number;
  rewardCoins?: number;
  claimed: boolean;
  completed?: boolean;
}

export interface ReadingHistoryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  count?: number;
  minutes?: number;
}

export interface UserProfile {
  name?: string;
  school?: string;
  exp: number;
  coins: number;
  level: number;
  avatar?: string;
  avatarUrl?: string;
  progressPercent?: number;
  ownedCostumes: string[];
  equippedCostumes: string[];
  unlockedMascots: string[];
  claimedLevels: number[];
  dailyMissions?: DailyMission[];
  readingHistory?: ReadingHistoryItem[];
  readHistory?: ReadingHistoryItem[];
}

const STORAGE_KEY = "nusascope_user_profile_v4";

export const DEFAULT_PROFILE: UserProfile = {
  name: "Pelajar Cerdas",
  school: "SMA Negeri 1 Indonesia",
  exp: 460,
  coins: 300,
  level: 2,
  avatar: "/mascots/opi-idle.png",
  progressPercent: 55,
  equippedCostumes: [],
  ownedCostumes: [],
  unlockedMascots: ["opi", "jalu", "titi", "bimo"],
  claimedLevels: [1],
  dailyMissions: [
    { id: "read_3", title: "Baca 3 artikel berita hari ini", target: 3, progress: 1, rewardExp: 100, rewardCoin: 100, rewardCoins: 100, claimed: false, completed: false },
    { id: "quiz_1", title: "Selesaikan 1 kuis literasi", target: 1, progress: 0, rewardExp: 150, rewardCoin: 150, rewardCoins: 150, claimed: false, completed: false },
    { id: "chat_1", title: "Tanya maskot soal isu daerah", target: 1, progress: 0, rewardExp: 80, rewardCoin: 80, rewardCoins: 80, claimed: false, completed: false },
  ],
  readingHistory: [
    { id: "1", title: "Mitigasi Bencana Gempa Cianjur", category: "Bencana Alam", date: "22 Nov 2026", count: 1, minutes: 5 },
    { id: "2", title: "Pojok Literasi Digital Papua", category: "Pendidikan", date: "21 Nov 2026", count: 1, minutes: 4 },
  ],
  readHistory: [
    { id: "1", title: "Mitigasi Bencana Gempa Cianjur", category: "Bencana Alam", date: "22 Nov 2026", count: 1, minutes: 5 },
    { id: "2", title: "Pojok Literasi Digital Papua", category: "Pendidikan", date: "21 Nov 2026", count: 1, minutes: 4 },
  ],
};

export function getUserProfile(): UserProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROFILE));
    return DEFAULT_PROFILE;
  }
  try {
    const parsed = JSON.parse(saved);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      exp: parsed.exp ?? DEFAULT_PROFILE.exp,
      equippedCostumes: parsed.equippedCostumes || [],
      ownedCostumes: parsed.ownedCostumes || [],
      unlockedMascots: parsed.unlockedMascots || ["opi", "jalu", "titi", "bimo"],
      claimedLevels: parsed.claimedLevels || [1],
      dailyMissions: parsed.dailyMissions || DEFAULT_PROFILE.dailyMissions,
      readingHistory: parsed.readingHistory || DEFAULT_PROFILE.readingHistory,
      readHistory: parsed.readHistory || DEFAULT_PROFILE.readHistory,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  window.dispatchEvent(new Event("profile-updated"));
}

export function addRewards(expToAdd: number, coinsToAdd: number): UserProfile {
  const profile = getUserProfile();
  const updated: UserProfile = {
    ...profile,
    exp: (profile.exp || 0) + expToAdd,
    coins: profile.coins + coinsToAdd,
  };
  saveUserProfile(updated);
  return updated;
}

export function getCurrentLevel(exp: number): number {
  if (exp >= 1000) return 4;
  if (exp >= 700) return 3;
  if (exp >= 400) return 2;
  return 1;
}

export const COSTUMES = [
  { 
    id: "c1", 
    name: "Pakaian Adat Sunda Opi", 
    mascotId: "opi", 
    price: 150, 
    image: "/mascots/opi-idle-adat.png", 
    desc: "Busana adat khas lengkap dengan atribut budaya untuk Opi." 
  },
  { 
    id: "c2", 
    name: "Atribut Adat Jalu", 
    mascotId: "jalu", 
    price: 150, 
    image: "/mascots/jalu-idle-adat.png", 
    desc: "Busana penjelajah dan atribut adat gagah untuk Jalu." 
  },
  { 
    id: "c3", 
    name: "Pakaian Adat Titi", 
    mascotId: "titi", 
    price: 200, 
    image: "/mascots/titi-idle-adat.png", 
    desc: "Busana tradisional anggun khas untuk Titi." 
  },
  { 
    id: "c4", 
    name: "Busana Adat Bimo", 
    mascotId: "bimo", 
    price: 200, 
    image: "/mascots/bimo-idle-adat.png", 
    desc: "Pakaian tradisional megah dan berwibawa untuk Bimo." 
  },
];