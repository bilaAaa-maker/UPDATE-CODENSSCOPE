import { useState, useEffect } from "react";
import { createLazyFileRoute, Link } from "@tanstack/react-router";
import { getUserProfile, saveUserProfile, COSTUMES, type UserProfile } from "@/lib/gamification";
import { useMascot } from "@/lib/mascot";
import { playSound } from "@/lib/sound";
import { Coins, Sparkles, Check, ArrowLeft } from "lucide-react";

export const Route = createLazyFileRoute("/toko")({
  component: TokoPage,
});

function TokoPage() {
  const { mascot } = useMascot();
  const [profile, setProfile] = useState<UserProfile>(getUserProfile());

  useEffect(() => {
    const handleUpdate = () => setProfile(getUserProfile());
    window.addEventListener("profile-updated", handleUpdate);
    return () => window.removeEventListener("profile-updated", handleUpdate);
  }, []);

  const handleBuyOrToggleEquip = (item: (typeof COSTUMES)[number]) => {
    const isOwned = profile.ownedCostumes.includes(item.id);

    if (isOwned) {
      if (mascot?.id !== item.mascotId) {
        playSound("wrong");
        alert(`Ups! ${item.name} ini khusus buat ${item.mascotId.toUpperCase()} aja. Ganti maskotmu dulu ya!`);
        return;
      }

      playSound("pop");
      const isEquipped = profile.equippedCostumes.includes(item.id);
      const newEquipped = isEquipped
        ? profile.equippedCostumes.filter((id) => id !== item.id)
        : [...profile.equippedCostumes, item.id];

      const updated = { ...profile, equippedCostumes: newEquipped };
      setProfile(updated);
      saveUserProfile(updated);
      return;
    }

    if (profile.coins < item.price) {
      playSound("wrong");
      alert("Koin kamu belum cukup!");
      return;
    }

    playSound("correct");
    const updated: UserProfile = {
      ...profile,
      coins: profile.coins - item.price,
      ownedCostumes: [...profile.ownedCostumes, item.id],
      equippedCostumes: mascot?.id === item.mascotId
        ? [...profile.equippedCostumes, item.id]
        : profile.equippedCostumes,
    };
    setProfile(updated);
    saveUserProfile(updated);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/" className="card-lift inline-flex items-center gap-2 rounded-xl bg-card border border-border px-4 py-2 text-xs font-bold text-navy shadow-soft">
          <ArrowLeft className="h-4 w-4" /> Kembali ke Peta
        </Link>
        <div className="flex items-center gap-2 rounded-full bg-sunny/60 border border-amber-300 px-4 py-1.5 text-xs font-bold text-amber-900">
          <Coins className="h-4 w-4" /> {profile.coins} Koin
        </div>
      </div>

      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl font-black text-navy flex items-center justify-center gap-2">
          <Sparkles className="h-7 w-7 text-brand-red" /> Toko Kostum Adat Maskot
        </h1>
        <p className="text-xs text-muted-foreground">Beli dan kenakan pakaian adat lengkap untuk masing-masing maskot kesayanganmu!</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {COSTUMES.map((item) => {
          const isOwned = profile.ownedCostumes.includes(item.id);
          const isEquipped = (profile.equippedCostumes || []).includes(item.id);

          return (
            <div key={item.id} className="rounded-3xl border border-border bg-card p-5 shadow-soft flex flex-col justify-between space-y-4">
              <div className="relative grid h-44 place-items-center rounded-2xl bg-muted/40 border border-border overflow-hidden p-2">
                <img src={item.image} alt={item.name} className="h-36 w-36 object-contain drop-shadow-md" />
                <span className="absolute top-2 right-2 rounded-full bg-brand-red/10 px-2.5 py-0.5 text-[10px] font-bold text-brand-red uppercase">
                  Khusus {item.mascotId}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-sm text-foreground">{item.name}</h3>
                <p className="text-[11px] text-muted-foreground">{item.desc}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs font-bold text-amber-800">🪙 {item.price}</span>
                <button
                  type="button"
                  onClick={() => handleBuyOrToggleEquip(item)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold shadow-soft transition ${
                    isEquipped
                      ? "bg-success text-white"
                      : isOwned
                      ? "bg-navy text-white"
                      : "bg-brand-red text-white hover:opacity-90"
                  }`}
                >
                  {isEquipped ? (
                    <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Dipakai</span>
                  ) : isOwned ? (
                    "Kenakan"
                  ) : (
                    "Beli"
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}