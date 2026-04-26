import { Box, Button, Heading, Image, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { getRecentlyViewedGames } from "../utils/recentlyViewed";

const RecentlyViewedPage = () => {
  const navigate = useNavigate();
  const games = getRecentlyViewedGames();

  return (
    <Box px={5} py={8}>
      <Stack spacing={5}>
        <Heading size="lg">Recently Viewed</Heading>
        {games.length === 0 ? (
          <Stack spacing={4} maxW="720px">
            <Text color="gray.300">
              Games you open will appear here so you can quickly jump back to
              them.
            </Text>
            <Button alignSelf="flex-start" colorScheme="blue" onClick={() => navigate("/")}>
              Browse Games
            </Button>
          </Stack>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} spacing={5}>
            {games.map((game) => (
              <Box
                key={game.id}
                as={RouterLink}
                to={`/games/${game.id}`}
                overflow="hidden"
                borderWidth="1px"
                borderColor="whiteAlpha.200"
                bg="blackAlpha.300"
                _hover={{ borderColor: "blue.300", textDecoration: "none" }}
              >
                {game.background_image && (
                  <Image
                    src={game.background_image}
                    alt={game.name}
                    width="100%"
                    height="150px"
                    objectFit="cover"
                  />
                )}
                <Stack spacing={1} p={4}>
                  <Heading size="sm">{game.name}</Heading>
                  <Text color="gray.400" fontSize="sm">
                    {game.released || "Release date unavailable"}
                  </Text>
                </Stack>
              </Box>
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Box>
  );
};

export default RecentlyViewedPage;
