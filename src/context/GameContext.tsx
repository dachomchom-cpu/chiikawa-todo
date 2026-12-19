"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
import { CHARACTERS, type CharacterId, type CharacterStats, type Purchase, type Quest, type QuestCategory, type RewardItem } from "@/types/game";

interface GameContextValue {
  quests: Quest[];
  stats: CharacterStats;
  characterId: CharacterId;
  shopItems: RewardItem[];
  purchases: Purchase[];
  loading: boolean;
  supabaseConnected: boolean;
  selectCharacter: (id: CharacterId) => void;
  addQuest: (title: string, category: QuestCategory, rewardCoins: number) => Promise<void>;
  toggleQuest: (id: string) => Promise<void>;
  deleteQuest: (id: string) => Promise<void>;
  buyItem: (item: RewardItem) => Promise<{ ok: boolean; message: string }>;
}

const DEFAULT_STATS: CharacterStats = {
  id: 1,
  name: "치이카와",
  coins: 0,
  weeding_exp: 35,
  subjugation_exp: 20,
  weeding_rank: "제초 5급",
  subjugation_rank: "토벌 초보",
};

const DEFAULT_QUESTS: Quest[] = [
  {
    id: "q-1",
    title: "책상 위 잡초(쓰레기) 정리하기",
    category: "weeding",
    reward_coins: 150,
    is_completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "q-2",
    title: "오늘의 알고리즘 1문제 토벌",
    category: "subjugation",
    reward_coins: 300,
    is_completed: false,
    created_at: new Date().toISOString(),
  },
  {
    id: "q-3",
    title: "물 1L 마시기",
    category: "weeding",
    reward_coins: 100,
    is_completed: true,
    created_at: new Date().toISOString(),
  },
];

const DEFAULT_SHOP_ITEMS: RewardItem[] = [
  { id: "i-1", name: "챠루메라 라면", description: "하치와레가 좋아하는 따뜻한 간장 라면", price: 50, emoji: "🍜", category: "snack" },
  { id: "i-2", name: "거대 푸딩", description: "열심히 일한 뒤 먹는 달콤한 보수", price: 80, emoji: "🍮", category: "snack" },
  { id: "i-3", name: "하얀 토벌봉", description: "토벌 효율이 올라가는 기분이 드는 무기", price: 150, emoji: "🪄", category: "gear" },
  { id: "i-4", name: "파자마 파티 세트", description: "포근한 밤을 위한 파자마", price: 200, emoji: "🛏️", category: "outfit" },
];

const GameContext = createContext<GameContextValue | null>(null);

function computeRank(exp: number, prefix: string): string {
  if (exp >= 200) return `${prefix} 1급`;
  if (exp >= 120) return `${prefix} 2급`;
  if (exp >= 70) return `${prefix} 3급`;
  if (exp >= 40) return `${prefix} 4급`;
  return `${prefix} 5급`;
}

const STORAGE_KEY = "chiikawa-todo-local-state-v1";

function loadLocalState(): {
  quests?: Quest[];
  stats?: CharacterStats;
  purchases?: Purchase[];
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLocalState(state: {
  quests: Quest[];
  stats: CharacterStats;
  purchases: Purchase[];
}) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [quests, setQuests] = useState<Quest[]>(isSupabaseConfigured ? [] : DEFAULT_QUESTS);
  const [stats, setStats] = useState<CharacterStats>(DEFAULT_STATS);
  const [characterId, setCharacterId] = useState<CharacterId>("chiikawa");
  const [shopItems, setShopItems] = useState<RewardItem[]>(DEFAULT_SHOP_ITEMS);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const savedChar = window.localStorage.getItem("chiikawa-todo-character-v1") as CharacterId | null;
      if (savedChar && savedChar in CHARACTERS) {
        setCharacterId(savedChar);
        setStats((prev) => ({ ...prev, name: CHARACTERS[savedChar].name }));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const selectCharacter = useCallback((id: CharacterId) => {
    setCharacterId(id);
    setStats((prev) => ({ ...prev, name: CHARACTERS[id].name }));
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem("chiikawa-todo-character-v1", id);
      } catch {
        // Ignore storage errors
      }
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      const saved = loadLocalState();
      if (saved) {
        if (saved.quests) setQuests(saved.quests);
        if (saved.stats) setStats(saved.stats);
        if (saved.purchases) setPurchases(saved.purchases);
      }
      setLoading(false);
      return;
    }

    if (authLoading) return;

    if (!user) {
      setQuests([]);
      setStats((prev) => ({ ...DEFAULT_STATS, name: prev.name }));
      setPurchases([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    async function loadFromSupabase() {
      try {
        const [qRes, sRes, iRes, pRes] = await Promise.all([
          supabase!.from("quests").select("*").order("created_at", { ascending: false }),
          supabase!.from("character_stats").select("*").eq("id", 1).single(),
          supabase!.from("reward_items").select("*").order("price", { ascending: true }),
          supabase!.from("purchases").select("*").order("purchased_at", { ascending: false }),
        ]);

        if (!qRes.error && qRes.data) setQuests(qRes.data as Quest[]);
        if (!sRes.error && sRes.data) setStats(sRes.data as CharacterStats);
        if (!iRes.error && iRes.data && iRes.data.length > 0) setShopItems(iRes.data as RewardItem[]);
        if (!pRes.error && pRes.data) setPurchases(pRes.data as Purchase[]);
      } catch (err) {
        console.error("Supabase load failed, using fallback data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadFromSupabase();
  }, [user, authLoading]);

  useEffect(() => {
    if (supabase || loading) return;
    saveLocalState({ quests, stats, purchases });
  }, [quests, stats, purchases, loading]);

  const addQuest = useCallback(async (title: string, category: QuestCategory, rewardCoins: number) => {
    const newQuest: Quest = {
      id: crypto.randomUUID(),
      title,
      category,
      reward_coins: rewardCoins,
      is_completed: false,
      created_at: new Date().toISOString(),
    };
    setQuests((prev) => [newQuest, ...prev]);

    if (supabase) {
      const { data, error } = await supabase
        .from("quests")
        .insert({ title, category, reward_coins: rewardCoins, is_completed: false })
        .select()
        .single();
      if (error) {
        console.error("Failed to add quest:", error);
        setQuests((prev) => prev.filter((q) => q.id !== newQuest.id));
      } else if (data) {
        setQuests((prev) => prev.map((q) => (q.id === newQuest.id ? (data as Quest) : q)));
      }
    }
  }, []);

  const toggleQuest = useCallback(async (id: string) => {
    const target = quests.find((q) => q.id === id);
    if (!target) return;

    const nextCompleted = !target.is_completed;
    const deltaCoins = nextCompleted ? target.reward_coins : -target.reward_coins;
    const deltaExp = nextCompleted ? 10 : -10;

    const prevQuests = quests;
    const prevStats = stats;

    setQuests((prev) => prev.map((q) => (q.id === id ? { ...q, is_completed: nextCompleted } : q)));

    const nextStats: CharacterStats = {
      ...stats,
      coins: Math.max(0, stats.coins + deltaCoins),
      weeding_exp: target.category === "weeding" ? Math.max(0, stats.weeding_exp + deltaExp) : stats.weeding_exp,
      subjugation_exp: target.category === "subjugation" ? Math.max(0, stats.subjugation_exp + deltaExp) : stats.subjugation_exp,
    };
    nextStats.weeding_rank = computeRank(nextStats.weeding_exp, "제초");
    nextStats.subjugation_rank = computeRank(nextStats.subjugation_exp, "토벌");
    setStats(nextStats);

    if (supabase) {
      const [qUpdate, sUpdate] = await Promise.all([
        supabase.from("quests").update({ is_completed: nextCompleted }).eq("id", id),
        supabase
          .from("character_stats")
          .update({
            coins: nextStats.coins,
            weeding_exp: nextStats.weeding_exp,
            subjugation_exp: nextStats.subjugation_exp,
            weeding_rank: nextStats.weeding_rank,
            subjugation_rank: nextStats.subjugation_rank,
          })
          .eq("id", 1),
      ]);
      if (qUpdate.error || sUpdate.error) {
        console.error("Failed to toggle quest:", qUpdate.error || sUpdate.error);
        setQuests(prevQuests);
        setStats(prevStats);
      }
    }
  }, [quests, stats]);

  const deleteQuest = useCallback(async (id: string) => {
    const prevQuests = quests;
    setQuests((prev) => prev.filter((q) => q.id !== id));
    if (supabase) {
      const { error } = await supabase.from("quests").delete().eq("id", id);
      if (error) {
        console.error("Failed to delete quest:", error);
        setQuests(prevQuests);
      }
    }
  }, [quests]);

  const buyItem = useCallback(async (item: RewardItem): Promise<{ ok: boolean; message: string }> => {
    if (stats.coins < item.price) {
      return { ok: false, message: "보유 코인이 부족해요! 제초나 토벌을 더 해볼까요?" };
    }

    const nextCoins = stats.coins - item.price;
    const newPurchase: Purchase = {
      id: crypto.randomUUID(),
      item_id: item.id,
      item_name: item.name,
      price: item.price,
      purchased_at: new Date().toISOString(),
    };

    const prevStats = stats;
    const prevPurchases = purchases;

    setStats((prev) => ({ ...prev, coins: nextCoins }));
    setPurchases((prev) => [newPurchase, ...prev]);

    if (supabase) {
      const [sUpdate, pInsert] = await Promise.all([
        supabase.from("character_stats").update({ coins: nextCoins }).eq("id", 1),
        supabase.from("purchases").insert({
          item_id: item.id,
          item_name: item.name,
          price: item.price,
        }),
      ]);
      if (sUpdate.error || pInsert.error) {
        console.error("Failed to buy item:", sUpdate.error || pInsert.error);
        setStats(prevStats);
        setPurchases(prevPurchases);
        return { ok: false, message: "구매 처리 중 오류가 발생했어요. 다시 시도해 주세요." };
      }
    }

    return { ok: true, message: `${item.emoji} ${item.name} 구매 완료!` };
  }, [stats, purchases]);

  return (
    <GameContext.Provider
      value={{
        quests,
        stats,
        characterId,
        shopItems,
        purchases,
        loading,
        supabaseConnected: isSupabaseConfigured,
        selectCharacter,
        addQuest,
        toggleQuest,
        deleteQuest,
        buyItem,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
}
