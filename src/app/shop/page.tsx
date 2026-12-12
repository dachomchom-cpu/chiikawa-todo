"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";

export default function ShopPage() {
  const { stats, shopItems, purchases, buyItem } = useGame();
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleBuy(item: (typeof shopItems)[number]) {
    const res = await buyItem(item);
    setFeedback(res.message);
    setTimeout(() => setFeedback(null), 2500);
  }

  return (
    <div className="space-y-6">
      <section className="kusa-card p-5 sm:p-6 bg-[var(--surface-variant)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-[var(--surface-bright)] border border-[var(--ink-border)] mb-2">
            REWARD SHOP
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">보수 상점</h2>
          <p className="text-sm text-[var(--outline)] mt-1">
            노동으로 모은 코인으로 맛있는 간식과 장비를 교환하세요.
          </p>
        </div>
        <div className="kusa-card px-5 py-3 bg-[var(--secondary-container)] text-center shrink-0">
          <div className="text-xs text-[var(--ink-border)] font-medium">내 지갑</div>
          <div className="font-mono font-bold text-2xl">🪙 {stats.coins}</div>
        </div>
      </section>

      {feedback && (
        <div className="kusa-card p-3.5 bg-[var(--weeding-container)] text-[#07542C] font-medium text-sm text-center">
          {feedback}
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {shopItems.map((item) => {
          const canAfford = stats.coins >= item.price;
          return (
            <div key={item.id} className="kusa-card p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-[var(--surface-low)] border-2 border-[var(--ink-border)] flex items-center justify-center text-3xl shrink-0">
                  {item.emoji}
                </div>
                <div>
                  <h3 className="font-bold text-base">{item.name}</h3>
                  <p className="text-xs text-[var(--outline)] mt-1">{item.description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[var(--outline-variant)]">
                <span className="font-mono font-bold text-base">🪙 {item.price}</span>
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => handleBuy(item)}
                  className={`kusa-btn px-4 py-2 text-sm font-bold cursor-pointer ${
                    canAfford
                      ? "bg-[var(--primary)] text-white"
                      : "bg-[var(--surface-low)] text-[var(--outline)] opacity-60 cursor-not-allowed"
                  }`}
                >
                  {canAfford ? "교환하기" : "코인 부족"}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {purchases.length > 0 && (
        <section className="kusa-card p-5 space-y-3">
          <h3 className="font-bold text-base">최근 교환 내역</h3>
          <ul className="space-y-2 text-sm">
            {purchases.slice(0, 5).map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between py-1.5 border-b border-[var(--outline-variant)] last:border-0"
              >
                <span>{p.item_name}</span>
                <span className="font-mono text-xs text-[var(--outline)]">-{p.price} 🪙</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
