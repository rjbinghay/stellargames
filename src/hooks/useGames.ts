import { useEffect, useMemo, useState } from "react";
import { CanceledError } from "axios";
import { GameQuery } from "../types";
import apiClient, { apiRoutes } from "../services/apiClient";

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

export interface ShortScreenshot {
  id: number;
  image: string;
}

export interface GameTag {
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
  added?: string;
  short_screenshots?: ShortScreenshot[];
  tags?: GameTag[];
}

const sortGames = (games: Game[], ordering: string | undefined | null) => {
  const sorted = [...games];

  switch (ordering) {
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "-released":
      sorted.sort(
        (a, b) =>
          new Date(b.released || 0).getTime() -
          new Date(a.released || 0).getTime(),
      );
      break;
    case "-metacritic":
      sorted.sort((a, b) => (b.metacritic || 0) - (a.metacritic || 0));
      break;
    case "-rating":
      sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      break;
    case "-added":
      sorted.sort(
        (a, b) =>
          new Date(b.added || b.released || 0).getTime() -
          new Date(a.added || a.released || 0).getTime(),
      );
      break;
    default:
      break;
  }

  return sorted;
};

const useGames = (gameQuery: GameQuery, page: number, pageSize: number) => {
  const [allGames, setAllGames] = useState<Game[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const genreId = gameQuery.genre?.id ?? null;
  const platformId = gameQuery.platform?.id ?? null;
  const sortOrder = gameQuery.sortOrder?.value ?? null;
  const searchText = gameQuery.searchText?.trim().toLowerCase() ?? "";
  const tagId = gameQuery.tag?.id ?? null;

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError("");

    apiClient
      .get<Game[]>(apiRoutes.stellar.games, { signal: controller.signal })
      .then((response) => {
        setAllGames(response.data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const filteredGames = useMemo(() => {
    const filtered = allGames.filter((game) => {
      const matchesGenre = genreId
        ? (game.genres ?? []).some((genre) => genre.id === genreId)
        : true;
      const matchesPlatform = platformId
        ? (game.parent_platforms ?? []).some(
            (platform) => platform.platform.id === platformId,
          )
        : true;
      const matchesSearch = searchText
        ? game.name.toLowerCase().includes(searchText)
        : true;
      const matchesTag = tagId
        ? (game.tags ?? []).some((tag) => tag.id === tagId)
        : true;

      return matchesGenre && matchesPlatform && matchesSearch && matchesTag;
    });

    return sortGames(filtered, sortOrder);
  }, [allGames, genreId, platformId, searchText, sortOrder]);

  const { data, next } = useMemo(() => {
    const pageStart = page === 1 ? 0 : 20 + (page - 2) * pageSize;
    const pageEnd = pageStart + pageSize;

    return {
      data: filteredGames.slice(pageStart, pageEnd),
      next: pageEnd < filteredGames.length ? String(page + 1) : null,
    };
  }, [filteredGames, page, pageSize]);

  return { data, error, isLoading, next };
};

export default useGames;
