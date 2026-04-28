import {
  Box,
  HStack,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { CanceledError } from "axios";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { Game } from "../hooks/useGames";
import apiClient, { apiRoutes } from "../services/apiClient";
import { addRecentlyViewedGame } from "../utils/recentlyViewed";

interface Props {
  onSearch: (searchString: string) => void;
  onSelect?: () => void;
}

const MIN_QUERY_LENGTH = 2;
const SEARCH_DELAY_MS = 300;

const LiveGameSearchBox = ({ onSearch, onSelect }: Props) => {
  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const normalizedSearchText = useMemo(() => searchText.trim(), [searchText]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (normalizedSearchText.length < MIN_QUERY_LENGTH) {
      setResults([]);
      setIsLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      setIsLoading(true);
      setError("");

      apiClient
        .get<Game[]>(apiRoutes.stellar.gameSearch, {
          params: { q: normalizedSearchText, limit: 8 },
          signal: controller.signal,
        })
        .then((response) => {
          setResults(response.data);
          setIsLoading(false);
        })
        .catch((err) => {
          if (err instanceof CanceledError) return;
          setError("Search failed. Please try again.");
          setResults([]);
          setIsLoading(false);
        });
    }, SEARCH_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [normalizedSearchText]);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    if (!normalizedSearchText) return;
    onSearch(normalizedSearchText);
  };

  const openGame = (game: Game) => {
    addRecentlyViewedGame({
      id: game.id,
      name: game.name,
      background_image: game.background_image,
      released: game.released,
      metacritic: game.metacritic,
      genres: game.genres,
      parent_platforms: game.parent_platforms,
      short_screenshots: game.short_screenshots,
    });
    onSelect?.();
    navigate(`/games/${game.id}`);
  };

  return (
    <Box width="100%">
      <form onSubmit={submitSearch}>
        <InputGroup>
          <InputLeftElement pointerEvents="none" children={<BsSearch />} />
          <Input
            ref={inputRef}
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            borderRadius={20}
            placeholder="Search games..."
            variant="filled"
          />
        </InputGroup>
      </form>

      <Box marginTop={4}>
        {isLoading && (
          <HStack justify="center" paddingY={4}>
            <Spinner size="sm" />
          </HStack>
        )}

        {!isLoading && error && (
          <Text color="red.300" fontSize="sm">
            {error}
          </Text>
        )}

        {!isLoading &&
          !error &&
          normalizedSearchText.length >= MIN_QUERY_LENGTH &&
          results.length === 0 && (
            <Text color="whiteAlpha.700" fontSize="sm">
              ...
            </Text>
          )}

        {!isLoading && results.length > 0 && (
          <VStack align="stretch" spacing={1}>
            {results.map((game) => (
              <HStack
                key={game.id}
                as="button"
                type="button"
                width="100%"
                padding={2}
                spacing={3}
                borderRadius="md"
                textAlign="left"
                transition="background 0.15s ease"
                _hover={{ bg: "whiteAlpha.100" }}
                onClick={() => openGame(game)}
              >
                <Image
                  src={game.background_image}
                  alt={game.name}
                  boxSize="42px"
                  borderRadius="md"
                  objectFit="cover"
                  fallback={
                    <Box boxSize="42px" borderRadius="md" bg="whiteAlpha.200" />
                  }
                />
                <Box flex="1" minW={0}>
                  <Text fontWeight="semibold" noOfLines={1}>
                    {game.name}
                  </Text>
                  <Text color="whiteAlpha.600" fontSize="xs" noOfLines={1}>
                    {game.released || "Release date unavailable"}
                  </Text>
                </Box>
                {game.metacritic && (
                  <Text color="green.300" fontSize="sm" fontWeight="bold">
                    {game.metacritic}
                  </Text>
                )}
              </HStack>
            ))}
          </VStack>
        )}
      </Box>
    </Box>
  );
};

export default LiveGameSearchBox;
