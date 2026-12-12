-- Kusa Labor (Chiikawa Todo) Supabase Schema

CREATE TABLE IF NOT EXISTS quests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('weeding', 'subjugation')),
  reward_coins INTEGER NOT NULL DEFAULT 10,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS character_stats (
  id INTEGER PRIMARY KEY DEFAULT 1,
  name TEXT NOT NULL DEFAULT '치이카와',
  coins INTEGER NOT NULL DEFAULT 120,
  weeding_exp INTEGER NOT NULL DEFAULT 35,
  subjugation_exp INTEGER NOT NULL DEFAULT 20,
  weeding_rank TEXT NOT NULL DEFAULT '제초 5급',
  subjugation_rank TEXT NOT NULL DEFAULT '토벌 초보',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reward_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price INTEGER NOT NULL,
  emoji TEXT NOT NULL DEFAULT '🎁',
  category TEXT NOT NULL DEFAULT 'snack'
);

CREATE TABLE IF NOT EXISTS purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  item_id UUID REFERENCES reward_items(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  price INTEGER NOT NULL,
  purchased_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed initial character stats
INSERT INTO character_stats (id, name, coins, weeding_exp, subjugation_exp, weeding_rank, subjugation_rank)
VALUES (1, '치이카와', 120, 35, 20, '제초 5급', '토벌 초보')
ON CONFLICT (id) DO NOTHING;

-- Seed initial quests
INSERT INTO quests (title, category, reward_coins, is_completed) VALUES
  ('책상 위 잡초(쓰레기) 정리하기', 'weeding', 15, FALSE),
  ('오늘의 알고리즘 1문제 토벌', 'subjugation', 30, FALSE),
  ('물 1L 마시기', 'weeding', 10, TRUE);

-- Seed initial reward items
INSERT INTO reward_items (name, description, price, emoji, category) VALUES
  ('챠루메라 라면', '하치와레가 좋아하는 따뜻한 간장 라면', 50, '🍜', 'snack'),
  ('거대 푸딩', '열심히 일한 뒤 먹는 달콤한 보수', 80, '🍮', 'snack'),
  ('하얀 토벌봉', '토벌 효율이 올라가는 기분이 드는 무기', 150, '🪄', 'gear'),
  ('파자마 파티 세트', '포근한 밤을 위한 파자마', 200, '🛏️', 'outfit');
