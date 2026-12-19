"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";
import type { QuestCategory } from "@/types/game";

export default function DashboardPage() {
  const { quests, stats, addQuest, toggleQuest, deleteQuest, loading } = useGame();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<QuestCategory>("weeding");
  const [rewardCoins, setRewardCoins] = useState(150);
  const [filter, setFilter] = useState<"all" | QuestCategory>("all");

  const filteredQuests = quests.filter((q) => (filter === "all" ? true : q.category === filter));
  const completedCount = quests.filter((q) => q.is_completed).length;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    await addQuest(trimmed, category, rewardCoins);
    setTitle("");
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="kusa-card p-5 sm:p-6 bg-[var(--surface-variant)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[var(--surface-bright)] border border-[var(--ink-border)] mb-2">
              TODAY&apos;S QUEST
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              오늘의 노동 일지
            </h2>
            <p className="text-sm text-[var(--outline)] mt-1">
              제초와 토벌을 완료하고 보수(코인)를 모아보세요!
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="kusa-card px-4 py-2.5 bg-[var(--surface-bright)] text-center">
              <div className="text-[11px] text-[var(--outline)]">완료율</div>
              <div className="font-mono font-bold text-lg">
                {completedCount}/{quests.length}
              </div>
            </div>
            <div className="kusa-card px-4 py-2.5 bg-[var(--secondary-container)] text-center">
              <div className="text-[11px] text-[var(--ink-border)]">보유 코인</div>
              <div className="font-mono font-bold text-lg">🪙 {stats.coins}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Add Quest Form */}
      <section className="kusa-card p-4 sm:p-5 bg-sky-100">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="새로운 제초 또는 토벌 할 일을 입력하세요..."
            className="w-full min-w-0 flex-1 px-4 py-2.5 rounded-xl border-2 border-[var(--ink-border)] bg-[var(--surface-low)] focus:outline-none focus:bg-white text-sm"
          />
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as QuestCategory)}
              className="flex-1 sm:flex-none min-w-0 px-3 py-2.5 rounded-xl border-2 border-[var(--ink-border)] bg-[var(--surface-bright)] text-sm font-medium"
            >
              <option value="weeding">🌱 제초</option>
              <option value="subjugation">⚔️ 토벌</option>
              <option value="pest_control">🐞 방충</option>
            </select>
            <select
              value={rewardCoins}
              onChange={(e) => setRewardCoins(Number(e.target.value))}
              className="flex-1 sm:flex-none min-w-0 px-3 py-2.5 rounded-xl border-2 border-[var(--ink-border)] bg-[var(--surface-bright)] text-sm font-mono font-bold"
            >
              <option value={100}>+100 🪙</option>
              <option value={150}>+150 🪙</option>
              <option value={300}>+300 🪙</option>
              <option value={500}>+500 🪙</option>
            </select>
            <button
              type="submit"
              className="kusa-btn w-full sm:w-auto px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm whitespace-nowrap cursor-pointer"
            >
              추가
            </button>
          </div>
        </form>
      </section>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto">
        {(
          [
            { key: "all", label: "전체" },
            { key: "weeding", label: "🌱 제초" },
            { key: "subjugation", label: "⚔️ 토벌" },
            { key: "pest_control", label: "🐞 방충" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === tab.key
                ? "bg-[var(--ink-border)] text-white border-[var(--ink-border)]"
                : "bg-[var(--surface-bright)] border-[var(--outline-variant)] text-[var(--foreground)] hover:border-[var(--ink-border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quest List */}
      <section className="space-y-3">
        {loading ? (
          <div className="kusa-card p-8 text-center text-sm text-[var(--outline)]">
            노동 일지를 불러오는 중...
          </div>
        ) : filteredQuests.length === 0 ? (
          <div className="kusa-card p-8 text-center text-sm text-[var(--outline)]">
            등록된 할 일이 없습니다. 위에서 새로운 노동을 추가해 보세요!
          </div>
        ) : (
          filteredQuests.map((quest) => {
            const categoryBadge =
              quest.category === "weeding"
                ? { label: "🌱 제초", className: "bg-[var(--weeding-container)] text-[#07542C]" }
                : quest.category === "subjugation"
                  ? { label: "⚔️ 토벌", className: "bg-[var(--subjugation-container)] text-[#7A0D25]" }
                  : { label: "🐞 방충", className: "bg-[#FFF3CD] text-[#7A5901]" };
            return (
              <div
                key={quest.id}
                className={`kusa-card p-4 flex items-center justify-between gap-3 transition-opacity ${
                  quest.is_completed ? "opacity-65 bg-[var(--surface-low)]" : ""
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleQuest(quest.id)}
                    aria-label={quest.is_completed ? "완료 취소" : "완료하기"}
                    className={`w-6 h-6 rounded-lg border-2 border-[var(--ink-border)] flex items-center justify-center shrink-0 cursor-pointer ${
                      quest.is_completed
                        ? "bg-[var(--weeding)] text-white"
                        : "bg-white hover:bg-[var(--surface-container)]"
                    }`}
                  >
                    {quest.is_completed ? "✓" : ""}
                  </button>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-md border border-[var(--ink-border)] ${categoryBadge.className}`}
                      >
                        {categoryBadge.label}
                      </span>
                      <span
                        className={`font-medium text-sm sm:text-base truncate ${
                          quest.is_completed ? "line-through text-[var(--outline)]" : ""
                        }`}
                      >
                        {quest.title}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono font-bold text-xs sm:text-sm px-2.5 py-1 rounded-full bg-[var(--secondary-container)] border border-[var(--ink-border)]">
                    +{quest.reward_coins} 🪙
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteQuest(quest.id)}
                    className="text-xs text-[var(--outline)] hover:text-[var(--primary)] px-2 py-1 cursor-pointer"
                    aria-label="삭제"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}
