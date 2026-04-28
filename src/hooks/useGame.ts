import { useEffect, useState } from "react";
import apiClient, { apiRoutes } from "../services/apiClient";
import { CanceledError } from "axios";
import { Game } from "./useGames";

export interface Publisher {
  id: number;
  name: string;
  slug: string;
}

export interface Developer {
  id: number;
  name: string;
  slug: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
}

export interface PlatformRequirements {
  minimum?: string;
  recommended?: string;
}

export interface PlatformDetail {
  platform: { id: number; name: string; slug: string };
  requirements_en?: PlatformRequirements;
  requirements?: PlatformRequirements;
}

export interface StoreInfo {
  id: number;
  name: string;
  slug: string;
  domain: string;
}

export interface Store {
  id: number;
  url: string;
  store: StoreInfo;
}

export interface Rating {
  id: number;
  title: string;
  count: number;
  percent: number;
}

export interface GameDetail extends Game {
  description_raw: string;
  description: string;
  website: string;
  playtime: number;
  publishers?: Publisher[];
  developers?: Developer[];
  tags?: Tag[];
  platforms?: PlatformDetail[];
  esrb_rating?: { id: number; name: string; slug: string } | null;
  stores?: Store[];
  ratings?: Rating[];
}

const useGame = (id: string | undefined) => {
  const [game, setGame] = useState<GameDetail | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    const controller = new AbortController();
    setIsLoading(true);
    setError("");
    setGame(null);

    apiClient
      .get<GameDetail>(apiRoutes.stellar.gameDetails(id), {
        signal: controller.signal,
      })
      .then((res) => {
        setGame(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  return { game, error, isLoading };
};

export default useGame;
