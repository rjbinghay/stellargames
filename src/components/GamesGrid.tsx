import { Box, Center, SimpleGrid, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import useGames, { Game } from "../hooks/useGames";
import GameCard from "./GameCard";
import GameCardSkeleton from "./GameCardSkeleton";
import { GameQuery } from "../types";

interface Props {
  gameQuery: GameQuery;
}

const INITIAL_SKELETON_COUNT = 20;
const INITIAL_PAGE_SIZE = 20;
const INCREMENTAL_PAGE_SIZE = 12;
const FIRST_INCREMENTAL_PAGE = 2;

const GamesGrid = ({ gameQuery }: Props) => {
  const [games, setGames] = useState<Game[]>([]);
  const [page, setPage] = useState(1);
  const [isLoadingMorePending, setIsLoadingMorePending] = useState(false);
  const [isAutoLoadWaiting, setIsAutoLoadWaiting] = useState(false);
  const pageSize = page === 1 ? INITIAL_PAGE_SIZE : INCREMENTAL_PAGE_SIZE;
  const { data, error, isLoading, next } = useGames(gameQuery, page, pageSize);
  const hasMore = next !== null;
  const isLoadingInitial = isLoading && page === 1 && games.length === 0;
  const isLoadingMore = page !== 1 && (isLoading || isLoadingMorePending);
  const showLoadMoreSpinner = isLoadingMore || isAutoLoadWaiting;

  const sentinelRef = useRef<HTMLDivElement>(null);
  const pendingPageRef = useRef<number | null>(null);
  const handledDataRef = useRef<Game[] | null>(null);
  const isLoadingRef = useRef(isLoading);
  const isLoadingMorePendingRef = useRef(isLoadingMorePending);
  const hasMoreRef = useRef(hasMore);
  const autoLoadTimerRef = useRef<number | null>(null);
  const queryKey = [
    gameQuery.genre?.id ?? "",
    gameQuery.platform?.id ?? "",
    gameQuery.sortOrder?.value ?? "",
    gameQuery.searchText ?? "",
  ].join("|");
  isLoadingRef.current = isLoading;
  isLoadingMorePendingRef.current = isLoadingMorePending;
  hasMoreRef.current = hasMore;

  useEffect(() => {
    if (autoLoadTimerRef.current) window.clearTimeout(autoLoadTimerRef.current);
    autoLoadTimerRef.current = null;
    pendingPageRef.current = 1;
    setIsAutoLoadWaiting(false);
    setIsLoadingMorePending(false);
    setGames([]);
    setPage(1);
  }, [queryKey]);

  useEffect(() => {
    if (
      pendingPageRef.current === page &&
      (isLoading || data === handledDataRef.current)
    )
      return;

    pendingPageRef.current = null;
    handledDataRef.current = data;

    if (page === 1) {
      setIsLoadingMorePending(false);
      setGames(data);
      return;
    }

    setGames((prev) => [...prev, ...data]);
    setIsLoadingMorePending(false);
  }, [data, page, isLoading]);

  const loadMore = () => {
    if (
      isLoadingRef.current ||
      isLoadingMorePendingRef.current ||
      !hasMoreRef.current
    )
      return;
    if (autoLoadTimerRef.current) window.clearTimeout(autoLoadTimerRef.current);
    autoLoadTimerRef.current = null;
    setIsAutoLoadWaiting(false);
    setPage((currentPage) => {
      const nextPage =
        currentPage === 1 ? FIRST_INCREMENTAL_PAGE : currentPage + 1;
      pendingPageRef.current = nextPage;
      setIsLoadingMorePending(true);
      return nextPage;
    });
  };

  useEffect(() => {
    if (!hasMore || isLoadingMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          if (!autoLoadTimerRef.current) {
            setIsAutoLoadWaiting(true);
            autoLoadTimerRef.current = window.setTimeout(loadMore, 2000);
          }
          return;
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (autoLoadTimerRef.current) {
        window.clearTimeout(autoLoadTimerRef.current);
        autoLoadTimerRef.current = null;
      }
      setIsAutoLoadWaiting(false);
    };
  }, [hasMore, isLoadingMore, games.length]);

  const initialSkeletons = Array.from(
    { length: INITIAL_SKELETON_COUNT },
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
          xl: 4,
        }}
        spacing={10}
        padding="20px"
      >
        {isLoadingInitial &&
          initialSkeletons.map((skel) => <GameCardSkeleton key={skel} />)}
        {games.map((game) => (
          <GameCard game={game} key={game.id} />
        ))}
      </SimpleGrid>
      {showLoadMoreSpinner && (
        <Center paddingY={8}>
          <Spinner size="xl" thickness="4px" />
        </Center>
      )}
      {hasMore && !isLoadingMore && (
        <Box ref={sentinelRef} height="1px" />
      )}
    </>
  );
};

export default GamesGrid;
