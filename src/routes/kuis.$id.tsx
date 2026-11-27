import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { getIssue } from "@/data/issues";
import { getUserProfile, saveUserProfile } from "@/lib/gamification";
import { playSound } from "@/lib/sound";
import { ArrowLeft, CheckCircle2, XCircle, Trophy } from "lucide-react";

export const Route = createFileRoute("/kuis/$id")({
  component: KuisPage,
});

function KuisPage() {
  const { id } = Route.useParams();
  const issue = getIssue(id);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!issue || !issue.quiz || issue.quiz.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-navy">Kuis tidak ditemukan</h1>
        <p className="text-sm text-muted-foreground">Data kuis untuk isu ini belum tersedia.</p>
        <Link to="/" className="card-lift inline-flex rounded-xl bg-brand-red px-5 py-2.5 text-xs font-bold text-white">
          Kembali ke Peta
        </Link>
      </div>
    );
  }

  const questions = issue.quiz;
  const currentQ = questions[currentIdx]!;

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);

    const isCorrect = optionIdx === currentQ.correct;
    if (isCorrect) {
      playSound("correct");
      setScore((s) => s + 1);
    } else {
      playSound("wrong");
    }
  };

  const handleNext = () => {
    playSound("pop");
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
      const earnedExp = score * 25 + 20;
      const earnedCoins = score * 30 + 20;

      const profile = getUserProfile();
      const updated = {
        ...profile,
        exp: profile.exp + earnedExp,
        coins: profile.coins + earnedCoins,
      };
      saveUserProfile(updated);
    }
  };

  if (isFinished) {
    const earnedExp = score * 25 + 20;
    const earnedCoins = score * 30 + 20;

    return (
      <div className="mx-auto max-w-xl px-4 py-12">
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-lift space-y-6">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sunny text-amber-900 shadow-sm">
            <Trophy className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-black text-navy">Kuis Selesai!</h1>
            <p className="text-sm text-muted-foreground">
              Kamu menjawab benar <strong className="text-navy">{score}</strong> dari <strong className="text-navy">{questions.length}</strong> pertanyaan.
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <div className="rounded-2xl bg-ivory px-5 py-3 border border-border">
              <span className="block text-xs text-muted-foreground">Hadiah EXP</span>
              <span className="font-display text-lg font-black text-brand-red">+{earnedExp} ⚡</span>
            </div>
            <div className="rounded-2xl bg-ivory px-5 py-3 border border-border">
              <span className="block text-xs text-muted-foreground">Hadiah Koin</span>
              <span className="font-display text-lg font-black text-amber-600">+{earnedCoins} 🪙</span>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <Link to="/" className="card-lift rounded-2xl bg-navy px-6 py-3 text-xs font-bold text-white">
              Kembali ke Peta
            </Link>
            <Link to="/toko" className="card-lift rounded-2xl bg-brand-red px-6 py-3 text-xs font-bold text-white">
              Belanja Kostum 🛒
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 space-y-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-navy">
        <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
      </Link>

      <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-soft space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <span className="text-xs font-bold text-brand-red">
            Pertanyaan {currentIdx + 1} dari {questions.length}
          </span>
          <span className="text-xs font-semibold text-muted-foreground">
            {issue.provinces.join(", ")}
          </span>
        </div>

        <h2 className="font-display text-xl font-bold text-navy leading-snug">{currentQ.question}</h2>

        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQ.correct;

            let btnStyle = "border-border bg-ivory hover:bg-muted";
            if (selectedOption !== null) {
              if (isCorrect) btnStyle = "border-success bg-success/15 text-success font-bold";
              else if (isSelected) btnStyle = "border-brand-red bg-brand-red/15 text-brand-red";
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleAnswer(idx)}
                disabled={selectedOption !== null}
                className={`card-lift w-full text-left rounded-2xl border-2 p-4 text-sm transition flex items-center justify-between cursor-pointer ${btnStyle}`}
              >
                <span>{opt}</span>
                {selectedOption !== null && isCorrect && <CheckCircle2 className="h-5 w-5 text-success shrink-0" />}
                {selectedOption !== null && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-brand-red shrink-0" />}
              </button>
            );
          })}
        </div>

        {selectedOption !== null && (
          <div className="space-y-4 pt-2">
            <div className="rounded-2xl bg-muted/60 p-4 text-xs text-foreground/80">
              <strong>Pembahasan:</strong> {currentQ.explanation}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="card-lift rounded-2xl bg-navy px-6 py-3 text-xs font-bold text-white cursor-pointer"
              >
                {currentIdx + 1 < questions.length ? "Pertanyaan Berikutnya →" : "Lihat Hasil Kuis"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}