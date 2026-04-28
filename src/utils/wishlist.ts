import { RecentlyViewedGame } from "./recentlyViewed";
import apiClient, { apiRoutes } from "../services/apiClient";

export const WISHLIST_CHANGED_EVENT = "stellar:wishlist-changed";
let wishlistCache: RecentlyViewedGame[] | null = null;
let wishlistRequest: Promise<RecentlyViewedGame[]> | null = null;

const notifyWishlistChanged = () => {
  window.dispatchEvent(new Event(WISHLIST_CHANGED_EVENT));
};

export const clearWishlistCache = () => {
  wishlistCache = null;
  wishlistRequest = null;
};

export const getWishlistGames = async (force = false): Promise<RecentlyViewedGame[]> => {
  if (!force && wishlistCache) return wishlistCache;
  if (!force && wishlistRequest) return wishlistRequest;

  wishlistRequest = apiClient
    .get<RecentlyViewedGame[]>(apiRoutes.users.wishlist)
    .then((response) => {
      wishlistCache = response.data;
      return response.data;
    })
    .finally(() => {
      wishlistRequest = null;
    });

  return wishlistRequest;
};

export const isWishlistedGame = async (gameId: number) => {
  const wishlistGames = await getWishlistGames();
  return wishlistGames.some((game) => game.id === gameId);
};

export const addWishlistGame = async (game: RecentlyViewedGame) => {
  const currentWishlist = wishlistCache ?? (await getWishlistGames().catch(() => []));
  const response = await apiClient.post<RecentlyViewedGame>(
    apiRoutes.users.wishlist,
    { game_id: game.id },
  );
  const savedGame = response.data;
  const existing = currentWishlist.filter((item) => item.id !== savedGame.id);
  wishlistCache = [savedGame, ...existing];
  notifyWishlistChanged();
  return savedGame;
};

export const removeWishlistGame = async (gameId: number) => {
  await apiClient.delete(apiRoutes.users.wishlistItem(gameId));
  wishlistCache = (wishlistCache ?? []).filter((game) => game.id !== gameId);
  notifyWishlistChanged();
};

export const toggleWishlistGame = async (game: RecentlyViewedGame) => {
  if (await isWishlistedGame(game.id)) {
    await removeWishlistGame(game.id);
    return false;
  }

  await addWishlistGame(game);
  return true;
};
