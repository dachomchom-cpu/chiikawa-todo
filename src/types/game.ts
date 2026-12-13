export type QuestCategory = "weeding" | "subjugation" | "pest_control";

export interface Quest {
  id: string;
  title: string;
  category: QuestCategory;
  reward_coins: number;
  is_completed: boolean;
  created_at: string;
}

export interface CharacterStats {
  id: number;
  name: string;
  coins: number;
  weeding_exp: number;
  subjugation_exp: number;
  weeding_rank: string;
  subjugation_rank: string;
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: string;
}

export interface Purchase {
  id: string;
  item_id: string;
  item_name: string;
  price: number;
  purchased_at: string;
}
