import { useEffect, useState } from "react";
import { CanceledError } from "axios";
import apiClient, { apiRoutes } from "../services/apiClient";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

interface ParentPlatformEntry {
  platform: Platform;
}

interface GameWithPlatforms {
  parent_platforms?: ParentPlatformEntry[];
}

const usePlatformList = () => {
  const [data, setData] = useState<Platform[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError("");

    apiClient
      .get<GameWithPlatforms[]>(apiRoutes.stellar.games, {
        signal: controller.signal,
      })
      .then((response) => {
        const platformMap = new Map<number, Platform>();

        response.data.forEach((game) => {
          (game.parent_platforms ?? []).forEach(({ platform }) => {
            platformMap.set(platform.id, platform);
          });
        });

        setData(
          Array.from(platformMap.values()).sort((a, b) =>
            a.name.localeCompare(b.name),
          ),
        );
        setIsLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  return { data, error, isLoading };
};

export default usePlatformList;
