import { Box, SimpleGrid, Text } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import useGames from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import { GameQuery } from "../types";

interface Props {
  gameQuery: GameQuery;
}

const INITIAL_SKELETON_COUNT = 20;
const INCREMENTAL_SKELETON_COUNT = 5;

const GamesGrid = ({ gameQuery }: Props) => {
  const { data, error, isLoading, isLoadingMore, hasMore, loadMore } =
    useGames(gameQuery);

  const sentinelRef = useRef<HTMLDivElement>(null);
  const loadMoreRef = useRef(loadMore);
  loadMoreRef.current = loadMore;

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMoreRef.current();
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, data.length]);

  const initialSkeletons = Array.from(
    { length: INITIAL_SKELETON_COUNT },
    (_, i) => i + 1,
  );
  const moreSkeletons = Array.from(
    { length: INCREMENTAL_SKELETON_COUNT },
    (_, i) => i + 1,
  );

  if (error) return <Text>{error}</Text>;

  return (
    <>
      <SimpleGrid
        columns={{
          sm: 1,
          md: 2,
          lg: 3,
          xl: 5,
        }}
        spacing={10}
        padding="20px"
      >
        {isLoading &&
          initialSkeletons.map((skel) => <GameCardSkeleton key={skel} />)}
        {data.map((game) => (
          <GameCard game={game} key={game.id} />
        ))}
        {isLoadingMore &&
          moreSkeletons.map((skel) => (
            <GameCardSkeleton key={`more-${skel}`} />
          ))}
      </SimpleGrid>
      <Box ref={sentinelRef} height="1px" />
    </>
  );
};

export default GamesGrid;
