import { GameQuery } from "../types";
import useData from "./useData";

export interface ParentPlatform {
  id: number;
  name: string;
  slug: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  slug: string;
  name: string;
  background_image: string;
  parent_platforms?: { platform: ParentPlatform }[];
  metacritic: number;
  released: string;
  genres?: Genre[];
  rating?: number;
  rating_top?: number;
}

const useGames = (gameQuery: GameQuery, page: number, pageSize: number) => {
  const baseParams = {
    genres: gameQuery.genre?.id,
    platforms: gameQuery.platform?.id,
    ordering: gameQuery.sortOrder?.value,
    search: gameQuery.searchText,
  };

  return useData<Game>(
    "/games",
    {
      params: { ...baseParams, page, page_size: pageSize },
    },
    [gameQuery, page, pageSize],
  );
};

export default useGames;
