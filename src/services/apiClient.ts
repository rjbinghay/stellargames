import axios from "axios";
import appConfig from "../config/appConfig";

const apiClient = axios.create({
  baseURL: appConfig.apiBaseUrl,
  withCredentials: true,
});

export const apiRoutes = {
  auth: {
    refresh: "/auth/refresh",
    logout: "/auth/logout",
  },
  users: {
    me: "/users/me",
    avatar: "/users/me/avatar",
    wishlist: "/users/me/wishlist",
    wishlistItem: (gameId: number) => `/users/me/wishlist/${gameId}`,
    password: "/users/me/password",
    email: "/users/me/email",
    login: "/users/login",
    register: "/users/register",
  },
  stellar: {
    games: "/stellar/games",
    gameSearch: "/stellar/games/search",
    genres: "/stellar/genres",
    gameDetails: (id: string) => `/stellar/game_details/${id}`,
  },
};

export default apiClient;
