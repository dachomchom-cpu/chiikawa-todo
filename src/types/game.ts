export type CharacterId = "chiikawa" | "hachiware" | "usagi";

export interface CharacterOption {
  id: CharacterId;
  name: string;
  image: string;
  quote: string;
}

export const CHARACTERS: Record<CharacterId, CharacterOption> = {
  chiikawa: {
    id: "chiikawa",
    name: "치이카와",
    image: "/images/characters/chiikawa.png",
    quote: "오늘도 열심히 제초하고 보수 모으자...!",
  },
  hachiware: {
    id: "hachiware",
    name: "하치와레",
    image: "/images/characters/hachiware.png",
    quote: "어떻게든 되겠지! 같이 힘내자!",
  },
  usagi: {
    id: "usagi",
    name: "우사기",
    image: "/images/characters/usagi.png",
    quote: "우라~!! 이야하~!!",
  },
};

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
