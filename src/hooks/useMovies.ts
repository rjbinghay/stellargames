import { useEffect, useState } from "react";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

export interface Movie {
  id: number;
  name: string;
  preview: string;
  data: {
    "480": string;
    max: string;
  };
}

interface MoviesResponse {
  count: number;
  results: Movie[];
}

const useMovies = (gameId: number) => {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    apiClient
      .get<MoviesResponse>(`/games/${gameId}/movies`, {
        signal: controller.signal,
      })
      .then((res) => setMovies(res.data.results))
      .catch((err) => {
        if (err instanceof CanceledError) return;
      });

    return () => controller.abort();
  }, [gameId]);

  return movies;
};

export default useMovies;
