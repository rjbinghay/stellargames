import useData from "./useData";

export interface Screenshot {
  id: number;
  image: string;
}

const useScreenshots = (gameId: number) => {
  const { data } = useData<Screenshot>(`/games/${gameId}/screenshots`, {}, [
    gameId,
  ]);

  return data;
};

export default useScreenshots;
