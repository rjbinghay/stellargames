import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

export interface Screenshot {
  id: number;
  image: string;
}

interface ScreenshotsResponse {
  count: number;
  results: Screenshot[];
}

const useScreenshots = (gameId: number) => {
  const [screenshots, setScreenshots] = useState<Screenshot[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .get<ScreenshotsResponse>(`/games/${gameId}/screenshots`, {
        signal: controller.signal,
      })
      .then((res) => setScreenshots(res.data.results))
      .catch((err) => {
        if (err instanceof CanceledError) return;
      });

    return () => controller.abort();
  }, [gameId]);

  return screenshots;
};

export default useScreenshots;
