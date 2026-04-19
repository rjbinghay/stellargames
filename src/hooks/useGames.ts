import { useCallback, useEffect, useRef, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";
import { GameQuery } from "../types";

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

interface FetchGamesResponse {
  count: number;
  next: string | null;
  results: Game[];
}

const INITIAL_PAGE_SIZE = 20;
const INCREMENTAL_PAGE_SIZE = 5;
const FIRST_INCREMENTAL_PAGE = INITIAL_PAGE_SIZE / INCREMENTAL_PAGE_SIZE + 1; // = 5

const useGames = (gameQuery: GameQuery) => {
  const [data, setData] = useState<Game[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const nextPageRef = useRef(FIRST_INCREMENTAL_PAGE);
  const inFlightRef = useRef(false);

  const baseParams = {
    genres: gameQuery.genre?.id,
    platforms: gameQuery.platform?.id,
    ordering: gameQuery.sortOrder?.value,
    search: gameQuery.searchText,
  };

  useEffect(() => {
    setIsLoading(true);
    setError("");
    setData([]);
    setHasMore(true);
    nextPageRef.current = FIRST_INCREMENTAL_PAGE;
    const controller = new AbortController();
    inFlightRef.current = true;

    apiClient
      .get<FetchGamesResponse>("/games", {
        signal: controller.signal,
        params: { ...baseParams, page: 1, page_size: INITIAL_PAGE_SIZE },
      })
      .then((res) => {
        setData(res.data.results);
        setHasMore(res.data.next !== null);
        setIsLoading(false);
        inFlightRef.current = false;
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setIsLoading(false);
        inFlightRef.current = false;
      });

    return () => {
      controller.abort();
      inFlightRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameQuery]);

  const loadMore = useCallback(() => {
    if (inFlightRef.current || !hasMore) return;
    inFlightRef.current = true;
    setIsLoadingMore(true);
    const page = nextPageRef.current;

    apiClient
      .get<FetchGamesResponse>("/games", {
        params: {
          ...baseParams,
          page,
          page_size: INCREMENTAL_PAGE_SIZE,
        },
      })
      .then((res) => {
        setData((prev) => [...prev, ...res.data.results]);
        setHasMore(res.data.next !== null);
        nextPageRef.current = page + 1;
        setIsLoadingMore(false);
        inFlightRef.current = false;
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setIsLoadingMore(false);
        inFlightRef.current = false;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMore, gameQuery]);

  return { data, error, isLoading, isLoadingMore, hasMore, loadMore };
};

export default useGames;
