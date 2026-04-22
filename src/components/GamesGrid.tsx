import { Box, SimpleGrid, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import useGames, { Game } from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import { GameQuery } from "../types";

interface Props {
  gameQuery: GameQuery;
}

const INITIAL_SKELETON_COUNT = 20;
const INCREMENTAL_SKELETON_COUNT = 5;
const INITIAL_PAGE_SIZE = 20;
const INCREMENTAL_PAGE_SIZE = 5;
const FIRST_INCREMENTAL_PAGE = INITIAL_PAGE_SIZE / INCREMENTAL_PAGE_SIZE + 1;

const GamesGrid = ({ gameQuery }: Props) => {
  const [games, setGames] = useState<Game[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = page === 1 ? INITIAL_PAGE_SIZE : INCREMENTAL_PAGE_SIZE;
  const { data, error, isLoading, next } = useGames(gameQuery, page, pageSize);
  const hasMore = next !== null;
  const isLoadingMore = isLoading && page !== 1;

  const sentinelRef = useRef<HTMLDivElement>(null);
  const pendingPageRef = useRef<number | null>(null);
  const handledDataRef = useRef<Game[] | null>(null);
  const isLoadingRef = useRef(isLoading);
  const hasMoreRef = useRef(hasMore);
  isLoadingRef.current = isLoading;
  hasMoreRef.current = hasMore;

  useEffect(() => {
    pendingPageRef.current = 1;
    setGames([]);
    setPage(1);
  }, [gameQuery]);

  useEffect(() => {
    if (
      pendingPageRef.current === page &&
      (isLoading || data === handledDataRef.current)
    )
      return;

    pendingPageRef.current = null;
    handledDataRef.current = data;

    if (page === 1) {
      setGames(data);
      return;
    }

    setGames((prev) => [...prev, ...data]);
  }, [data, page]);

  const loadMore = () => {
    if (isLoadingRef.current || !hasMoreRef.current) return;
    setPage((currentPage) => {
      const nextPage =
        currentPage === 1 ? FIRST_INCREMENTAL_PAGE : currentPage + 1;
      pendingPageRef.current = nextPage;
      return nextPage;
    });
  };

  useEffect(() => {
    if (!hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, games.length]);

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
        {games.map((game) => (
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
