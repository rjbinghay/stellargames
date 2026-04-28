import { Button, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { CanceledError } from "axios";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SortOrder } from "./SortSelector";
import GameCard from "./GameCard";
import { Game } from "../hooks/useGames";
import { Platform } from "../hooks/usePlatformsList";
import apiClient, { apiRoutes } from "../services/apiClient";
import { GameQuery } from "../types";
import {
  getRecentlyViewedGames,
  RecentlyViewedGame,
} from "../utils/recentlyViewed";

interface Props {
  gameQuery: GameQuery;
  platform: Platform | null;
  sortOrder: SortOrder | null;
}

const RecentlyViewedGames = ({ gameQuery, platform, sortOrder }: Props) => {
  const navigate = useNavigate();
  const [storedGames] = useState<RecentlyViewedGame[]>(() =>
    getRecentlyViewedGames(),
  );
  const [allGames, setAllGames] = useState<Game[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    apiClient
      .get<Game[]>(apiRoutes.stellar.games, { signal: controller.signal })
      .then((response) => setAllGames(response.data))
      .catch((err) => {
        if (err instanceof CanceledError) return;
      });

    return () => controller.abort();
  }, []);

  const games = useMemo(() => {
    const gamesById = new Map(allGames.map((game) => [game.id, game]));
    const enrichedGames = storedGames.map((storedGame) => {
      const fullGame = gamesById.get(storedGame.id);
      return fullGame ? { ...storedGame, ...fullGame } : storedGame;
    });

    const filteredGames = enrichedGames.filter((game) => {
      const matchesGenre = gameQuery.genre
        ? game.genres?.some((genre) => genre.id === gameQuery.genre?.id)
        : true;
      const matchesPlatform = platform
        ? game.parent_platforms?.some(
            (item) => item.platform.id === platform.id,
          )
        : true;

      return matchesGenre && matchesPlatform;
    });

    return [...filteredGames].sort((a, b) => {
      switch (sortOrder?.value) {
        case "name":
          return a.name.localeCompare(b.name);
        case "-released":
          return (b.released ?? "").localeCompare(a.released ?? "");
        case "-metacritic":
        case "-rating":
          return (b.metacritic ?? 0) - (a.metacritic ?? 0);
        default:
          return 0;
      }
    });
  }, [allGames, gameQuery.genre, platform, sortOrder, storedGames]);

  if (games.length === 0) {
    return (
      <Stack spacing={4} maxW="720px" px={5}>
        <Text color="gray.300">
          Games you open will appear here so you can quickly jump back to them.
        </Text>
        <Button
          alignSelf="flex-start"
          colorScheme="blue"
          onClick={() => navigate("/")}
        >
          Browse Games
        </Button>
      </Stack>
    );
  }

  return (
    <SimpleGrid
      columns={{ base: 1, md: 2, lg: 3, xl: 4 }}
      spacing={10}
      padding="20px"
    >
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </SimpleGrid>
  );
};

export default RecentlyViewedGames;
