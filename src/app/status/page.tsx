"use client";

import { useGame } from "@/context/GameContext";
import { CHARACTERS, type CharacterId } from "@/types/game";

const RANK_THRESHOLDS = [0, 40, 70, 120, 200];

function getRankProgress(exp: number): number {
  if (exp >= 200) return 100;
  for (let i = 0; i < RANK_THRESHOLDS.length - 1; i++) {
    const min = RANK_THRESHOLDS[i];
    const max = RANK_THRESHOLDS[i + 1];
    if (exp < max) {
      return Math.max(8, Math.round(((exp - min) / (max - min)) * 100));
    }
  }
  return 100;
}

export default function StatusPage() {
  const { stats, quests, characterId, selectCharacter } = useGame();
  const currentCharacter = CHARACTERS[characterId];
  const completedWeeding = quests.filter((q) => q.category === "weeding" && q.is_completed).length;
  const completedSubjugation = quests.filter((q) => q.category === "subjugation" && q.is_completed).length;

  return (
    <div className="space-y-6">
      <section className="kusa-card p-6 bg-[var(--surface-variant)] flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-2xl bg-[var(--surface-bright)] border-2 border-[var(--ink-border)] shadow-[0_3px_0_0_#3B2B23] flex items-center justify-center p-2 shrink-0">
          <img
            src={currentCharacter.image}
            alt={currentCharacter.name}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="text-center sm:text-left space-y-2">
          <div className="inline-block text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--secondary-container)] border border-[var(--ink-border)]">
            CHARACTER STATUS
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{currentCharacter.name}</h2>
          <p className="text-sm bg-[var(--surface-bright)] px-3.5 py-2 rounded-xl border-2 border-[var(--ink-border)] inline-block">
            &ldquo;{currentCharacter.quote}&rdquo;
          </p>
        </div>
      </section>

      <section className="kusa-card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base">캐릭터 선택</h3>
          <span className="text-xs text-[var(--outline)]">함께 노동할 캐릭터를 골라보세요</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {(Object.keys(CHARACTERS) as CharacterId[]).map((id) => {
            const char = CHARACTERS[id];
            const isSelected = id === characterId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => selectCharacter(id)}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[var(--secondary-container)] border-[var(--ink-border)] shadow-[0_3px_0_0_#3B2B23] -translate-y-0.5"
                    : "bg-[var(--surface-bright)] border-[var(--outline-variant)] hover:border-[var(--ink-border)]"
                }`}
              >
                <div className="w-16 h-16 flex items-center justify-center">
                  <img
                    src={char.image}
                    alt={char.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-display font-bold text-sm">{char.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="kusa-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#07542C] bg-[var(--weeding-container)] px-3 py-1 rounded-full border border-[var(--ink-border)]">
              🌱 제초 랭크
            </span>
            <span className="font-display font-bold text-lg">{stats.weeding_rank}</span>
          </div>
          <div className="w-full h-3.5 bg-[var(--surface-low)] rounded-full border-2 border-[var(--ink-border)] overflow-hidden">
            <div
              className="h-full bg-[var(--weeding)] transition-all"
              style={{ width: `${getRankProgress(stats.weeding_exp)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-[var(--outline)] font-mono">
            <span>EXP {stats.weeding_exp}</span>
            <span>완료 {completedWeeding}건</span>
          </div>
        </div>

        <div className="kusa-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#7A0D25] bg-[var(--subjugation-container)] px-3 py-1 rounded-full border border-[var(--ink-border)]">
              ⚔️ 토벌 랭크
            </span>
            <span className="font-display font-bold text-lg">{stats.subjugation_rank}</span>
          </div>
          <div className="w-full h-3.5 bg-[var(--surface-low)] rounded-full border-2 border-[var(--ink-border)] overflow-hidden">
            <div
              className="h-full bg-[var(--subjugation)] transition-all"
              style={{ width: `${getRankProgress(stats.subjugation_exp)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-[var(--outline)] font-mono">
            <span>EXP {stats.subjugation_exp}</span>
            <span>완료 {completedSubjugation}건</span>
          </div>
        </div>
      </div>
    </div>
  );
}
