import useData from "./useData";

export interface Movie {
  id: number;
  name: string;
  preview: string;
  data: {
    "480": string;
    max: string;
  };
}

const useMovies = (gameId: number) => {
  const { data } = useData<Movie>(`/games/${gameId}/movies`, {}, [gameId]);

  return data;
};

export default useMovies;
