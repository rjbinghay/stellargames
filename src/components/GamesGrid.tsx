import { SimpleGrid, Text } from "@chakra-ui/react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import { GameQuery } from "../App";

interface Props {
  gameQuery: GameQuery;
}

const GamesGrid = ({ gameQuery }: Props) => {
  const { data, error, isLoading } = useGames(gameQuery);

  const skeletons = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <>
      {error ? (
        <Text>{error}</Text>
      ) : (
        <SimpleGrid
          columns={{
            sm: 1,
            md: 2,
            lg: 3,
            xl: 4,
          }}
          spacing={10}
          padding="20px"
        >
          {isLoading &&
            skeletons.map((skel) => <GameCardSkeleton key={skel} />)}
          {data.map((game) => (
            <GameCard game={game} key={game.id} />
          ))}
        </SimpleGrid>
      )}
    </>
  );
};

export default GamesGrid;
