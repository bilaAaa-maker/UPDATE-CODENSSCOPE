import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { getUserProfile, saveUserProfile, getCurrentLevel, type UserProfile } from "@/lib/gamification";
import { playSound } from "@/lib/sound";
import { ShoppingBag, Trophy, Coins, Camera, X } from "lucide-react";

export function SiteHeader() {
  const [profile, setProfile] = useState<UserProfile>(getUserProfile());
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    const handleUpdate = () => setProfile(getUserProfile());
    window.addEventListener("profile-updated", handleUpdate);
    return () => window.removeEventListener("profile-updated", handleUpdate);
  }, []);

  const levelNum = getCurrentLevel(profile.exp);
  const progressPercent = Math.min(100, Math.round((profile.exp % 400) / 4));

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const result = uploadEvent.target?.result as string;
      if (result) {
        const updated = { ...profile, avatar: result };
        setProfile(updated);
        saveUserProfile(updated);
        playSound("reply");
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className="bg-navy text-primary-foreground py-2 px-4 text-xs font-medium">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-red px-2.5 py-1 font-bold shadow-sm">
              <Trophy className="h-3.5 w-3.5" /> Lv.{levelNum} Pejuang Berita
            </span>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-32 h-2.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-sunny transition-all" style={{ width: `${progressPercent}%` }} />
              </div>
              <span className="opacity-90 font-semibold">{profile.exp} EXP</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-500/20 px-2.5 py-1 text-sunny font-bold border border-amber-400/30">
              <Coins className="h-3.5 w-3.5 text-sunny" /> {profile.coins} Koin
            </span>

            <button
              type="button"
              onClick={() => { playSound("open"); setProfileModalOpen(true); }}
              className="inline-flex items-center gap-2 rounded-full bg-card px-3.5 py-1 text-foreground font-bold shadow hover:bg-muted transition"
            >
              <div className="h-5 w-5 overflow-hidden rounded-full grid place-items-center bg-muted text-xs">
                {profile.avatar && profile.avatar.startsWith("data:") ? (
                  <img src={profile.avatar} alt="Avatar" className="h-full w-full object-cover" />
                ) : (
                  <span>{profile.avatar || "🦊"}</span>
                )}
              </div>
              <span>{profile.name}</span>
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="text-navy">NUSAS</span>
            <span className="text-brand-red">CO</span>
            <span className="text-navy">PE</span>
          </Link>

         <nav className="hidden md:flex items-center gap-6 font-semibold text-sm">
  <Link to="/" className="header-link hover:text-brand-red transition">Peta</Link>
  <Link to="/jelajah" className="header-link hover:text-brand-red transition">Jelajah Isu</Link>
  <Link to="/toko" className="header-link hover:text-brand-red transition">Toko Kostum</Link>
  <Link to="/teman-eksplorasi" className="header-link hover:text-brand-red transition">Teman Eksplorasi</Link>
  <Link to="/metodologi" className="header-link hover:text-brand-red transition">Metodologi</Link>
  <Link to="/tentang" className="header-link hover:text-brand-red transition">Tentang</Link>
</nav>

          <Link
            to="/toko"
            className="card-lift flex items-center gap-2.5 rounded-full border border-border bg-card py-2 px-4 shadow-sm md:hidden"
          >
            <ShoppingBag className="h-4 w-4 text-brand-red" />
            <span className="text-xs font-bold text-brand-red">Toko Kostum</span>
          </Link>
        </div>
      </header>

      {profileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl bg-ivory p-6 shadow-lift border border-border">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-display text-xl font-bold text-navy">Dashboard Akun & Statistik</h2>
              <button onClick={() => { playSound("pop"); setProfileModalOpen(false); }} className="rounded-xl p-2 text-muted-foreground hover:bg-muted">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <div className="flex items-center gap-4 rounded-2xl bg-card p-4 border border-border">
                <div className="relative group h-16 w-16 overflow-hidden rounded-2xl bg-muted grid place-items-center text-3xl border-2 border-brand-red/30 shadow-sm">
                  {profile.avatar && profile.avatar.startsWith("data:") ? (
                    <img src={profile.avatar} alt="Avatar" className="h-full w-full object-cover" />
                  ) : (
                    <span>{profile.avatar || "🦊"}</span>
                  )}
                  <label className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-[10px] cursor-pointer transition">
                    <Camera className="h-5 w-5 mb-0.5" />
                    <span>Ganti</span>
                    <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                  </label>
                </div>

                <div className="flex-1 space-y-1">
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => {
                      const updated = { ...profile, name: e.target.value };
                      setProfile(updated);
                      saveUserProfile(updated);
                    }}
                    className="font-bold text-base bg-transparent border-b border-border w-full focus:outline-none"
                    placeholder="Nama panggilan..."
                  />
                  <input
                    type="text"
                    value={profile.school}
                    onChange={(e) => {
                      const updated = { ...profile, school: e.target.value };
                      setProfile(updated);
                      saveUserProfile(updated);
                    }}
                    className="text-xs text-muted-foreground bg-transparent border-b border-border w-full focus:outline-none"
                    placeholder="Nama sekolah asal..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-card p-3 border border-border text-center">
                  <p className="text-[11px] text-muted-foreground">Total EXP</p>
                  <p className="text-lg font-black text-brand-red mt-1">{profile.exp}</p>
                </div>
                <div className="rounded-2xl bg-card p-3 border border-border text-center">
                  <p className="text-[11px] text-muted-foreground">Total Koin</p>
                  <p className="text-lg font-black text-amber-500 mt-1">{profile.coins} 🪙</p>
                </div>
                <div className="rounded-2xl bg-card p-3 border border-border text-center">
                  <p className="text-[11px] text-muted-foreground">Level</p>
                  <p className="text-sm font-bold text-navy mt-1">Lv.{levelNum}</p>
                </div>
              </div>

              <div className="rounded-2xl bg-card p-4 border border-border">
                <h3 className="font-bold text-sm mb-2">Riwayat Membaca Minggu Ini</h3>
                <div className="space-y-2">
                  {(profile.readingHistory || []).slice(-4).map((h, i) => (
                    <div key={i} className="flex justify-between text-xs py-1 border-b border-border/50">
                      <span>{h.date}</span>
                      <span className="font-semibold text-brand-red">{h.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}