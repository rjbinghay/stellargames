import { Button, SimpleGrid, Spinner, Stack, Text } from "@chakra-ui/react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Platform } from "../hooks/usePlatformsList";
import useWishlistGames from "../hooks/useWishlistGames";
import { useAuth } from "../services/AuthContext";
import { GameQuery } from "../types";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";
import GameCard from "./GameCard";
import { SortOrder } from "./SortSelector";

interface Props {
  gameQuery: GameQuery;
  platform: Platform | null;
  sortOrder: SortOrder | null;
}

const WishlistGames = ({ gameQuery, platform, sortOrder }: Props) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { wishlistGames, isLoading, error } = useWishlistGames();

  const navigateToLogin = () => {
    rotateStoredBackgroundImage("auth");
    navigate("/login");
  };

  const games = useMemo(() => {
    const filteredGames = wishlistGames.filter((game) => {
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
  }, [gameQuery.genre, platform, sortOrder, wishlistGames]);

  if (!user) {
    return (
      <Stack spacing={4} maxW="720px" px={5}>
        <Text color="gray.300">Sign in to view your wishlist.</Text>
        <Button
          alignSelf="flex-start"
          colorScheme="blue"
          onClick={navigateToLogin}
        >
          Sign In
        </Button>
      </Stack>
    );
  }

  if (isLoading) {
    return <Spinner mx={5} />;
  }

  if (error) {
    return (
      <Text color="red.300" px={5}>
        {error}
      </Text>
    );
  }

  if (games.length === 0) {
    return (
      <Stack spacing={4} maxW="720px" px={5}>
        <Text color="gray.300">Games you save for later will appear here.</Text>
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

export default WishlistGames;
