export interface RecentlyViewedGame {
  id: number;
  name: string;
  background_image: string;
  released?: string;
  metacritic?: number;
}

const RECENTLY_VIEWED_KEY = "stellar_recently_viewed_games";
const MAX_RECENTLY_VIEWED = 12;

export const getRecentlyViewedGames = (): RecentlyViewedGame[] => {
  try {
    const stored = localStorage.getItem(RECENTLY_VIEWED_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const addRecentlyViewedGame = (game: RecentlyViewedGame) => {
  const existing = getRecentlyViewedGames().filter((item) => item.id !== game.id);
  const next = [game, ...existing].slice(0, MAX_RECENTLY_VIEWED);
  localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(next));
};
