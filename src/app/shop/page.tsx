"use client";

import { useState } from "react";
import { useGame } from "@/context/GameContext";

export default function ShopPage() {
  const { stats, shopItems, purchases, buyItem } = useGame();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "affordable">("all");

  const filteredItems =
    filter === "affordable" ? shopItems.filter((item) => stats.coins >= item.price) : shopItems;

  const featuredItem =
    filteredItems.length > 0
      ? filteredItems.reduce((max, item) => (item.price > max.price ? item : max), filteredItems[0])
      : null;
  const gridItems = featuredItem
    ? filteredItems.filter((item) => item.id !== featuredItem.id)
    : [];

  async function handleBuy(item: (typeof shopItems)[number]) {
    const res = await buyItem(item);
    setFeedback(res.message);
    setTimeout(() => setFeedback(null), 2500);
  }

  return (
    <div className="space-y-6">
      <section className="kusa-card p-4 sm:p-5 bg-[var(--surface-variant)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-block text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--surface-bright)] border border-[var(--ink-border)] mb-1.5">
            REWARD SHOP
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold">보수 상점</h2>
          <p className="text-xs sm:text-sm text-[var(--outline)] mt-0.5">
            모은 코인으로 간식과 장비를 교환하세요.
          </p>
        </div>
        <div className="kusa-card px-3.5 py-2 bg-[var(--secondary-container)] text-center shrink-0">
          <div className="text-[11px] text-[var(--ink-border)] font-medium">내 지갑</div>
          <div className="font-mono font-bold text-lg sm:text-xl">🪙 {stats.coins}</div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(
          [
            { key: "all", label: `전체 (${shopItems.length})` },
            {
              key: "affordable",
              label: `교환 가능 (${shopItems.filter((i) => stats.coins >= i.price).length})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border-2 transition-colors cursor-pointer ${
              filter === tab.key
                ? "bg-[var(--ink-border)] text-white border-[var(--ink-border)]"
                : "bg-[var(--surface-bright)] border-[var(--outline-variant)] text-[var(--foreground)] hover:border-[var(--ink-border)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="kusa-card p-3.5 bg-[var(--weeding-container)] text-[#07542C] font-medium text-sm text-center">
          {feedback}
        </div>
      )}

      {!featuredItem ? (
        <div className="kusa-card p-8 text-center text-sm text-[var(--outline)]">
          현재 보유 코인으로 교환 가능한 상품이 없습니다.
        </div>
      ) : (
        <div className="space-y-4">
          {/* Featured Item */}
          {(() => {
            const canAfford = stats.coins >= featuredItem.price;
            return (
              <section className="kusa-card p-4 sm:p-5 bg-[var(--secondary-container)]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 h-16 rounded-2xl bg-[var(--surface-bright)] border-2 border-[var(--ink-border)] flex items-center justify-center text-4xl shrink-0">
                    {featuredItem.emoji}
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--secondary-container)] border border-[var(--ink-border)] mb-1">
                      ★ 추천 보수
                    </span>
                    <h3 className="font-bold text-base sm:text-lg truncate">{featuredItem.name}</h3>
                    <p className="text-xs text-[var(--outline)] mt-0.5 line-clamp-2">
                      {featuredItem.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--outline-variant)] shrink-0">
                  <span className="font-mono font-bold text-base sm:text-lg">
                    🪙 {featuredItem.price}
                  </span>
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => handleBuy(featuredItem)}
                    className={`kusa-btn px-4 py-2 text-sm font-bold cursor-pointer ${
                      canAfford
                        ? "bg-[var(--primary)] text-white"
                        : "bg-[var(--surface-low)] text-[var(--outline)] opacity-60 cursor-not-allowed"
                    }`}
                  >
                    {canAfford ? "교환하기" : "코인 부족"}
                  </button>
                </div>
              </section>
            );
          })()}

          {/* 2-Column Grid Items */}
          {gridItems.length > 0 && (
            <section className="grid grid-cols-2 gap-3 sm:gap-4">
              {gridItems.map((item) => {
                const canAfford = stats.coins >= item.price;
                return (
                  <div
                    key={item.id}
                    className="kusa-card p-3.5 sm:p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="w-12 h-12 rounded-xl bg-[var(--surface-low)] border-2 border-[var(--ink-border)] flex items-center justify-center text-2xl">
                        {item.emoji}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base leading-snug">{item.name}</h3>
                        <p className="text-[11px] sm:text-xs text-[var(--outline)] mt-1 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 pt-2 border-t border-[var(--outline-variant)]">
                      <span className="font-mono font-bold text-sm">🪙 {item.price}</span>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => handleBuy(item)}
                        className={`kusa-btn w-full py-1.5 text-xs sm:text-sm font-bold cursor-pointer ${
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
          )}
        </div>
      )}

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
