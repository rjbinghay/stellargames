import { useEffect, useState } from "react";
import { CanceledError } from "axios";
import apiClient, { apiRoutes } from "../services/apiClient";

export interface Genre {
  id: number;
  name: string;
  slug?: string;
  image_background: string;
}

const useGenres = () => {
  const [data, setData] = useState<Genre[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError("");

    apiClient
      .get<Genre[]>(apiRoutes.stellar.genres, { signal: controller.signal })
      .then((response) => {
        setData(response.data);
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

export default useGenres;
