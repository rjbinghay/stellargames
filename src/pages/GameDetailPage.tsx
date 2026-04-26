import {
  Box,
  Button,
  Grid,
  GridItem,
  Heading,
  Image,
  SimpleGrid,
  Spinner,
  Stack,
  Tag,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { useNavigate, useParams } from "react-router-dom";
import { GAME_DETAIL_BACKGROUND_OPACITY } from "../config/appConfig";
import useGame from "../hooks/useGame";
import { useEffect, useState } from "react";
import { addRecentlyViewedGame } from "../utils/recentlyViewed";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { isWishlistedGame, toggleWishlistGame } from "../utils/wishlist";
import { useAuth } from "../services/AuthContext";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";

interface FieldProps {
  label: string;
  children: React.ReactNode;
}

const Field = ({ label, children }: FieldProps) => (
  <Box>
    <Text color="gray.400" fontSize="sm" mb={1}>
      {label}
    </Text>
    <Box fontSize="md">{children}</Box>
  </Box>
);

const GameDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { game, error, isLoading } = useGame(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isWishlistSaving, setIsWishlistSaving] = useState(false);

  useEffect(() => {
    if (!game) return;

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
    if (!user) {
      setIsWishlisted(false);
      return;
    }

    isWishlistedGame(game.id)
      .then(setIsWishlisted)
      .catch(() => setIsWishlisted(false));
  }, [game, user]);

  const toggleWishlist = async () => {
    if (!game) return;

    if (!user) {
      rotateStoredBackgroundImage("auth");
      navigate("/login");
      return;
    }

    setIsWishlistSaving(true);
    try {
      setIsWishlisted(await toggleWishlistGame(game));
    } finally {
      setIsWishlistSaving(false);
    }
  };

  if (isLoading)
    return (
      <Box padding={10}>
        <Spinner />
      </Box>
    );
  if (error) return <Text padding={10}>{error}</Text>;
  if (!game) return null;

  return (
    <Box position="relative">
      {game.background_image && (
        <Box
          position="fixed"
          inset={0}
          zIndex={0}
          pointerEvents="none"
          bgGradient="linear(to-b, blackAlpha.300, blackAlpha.600)"
        >
          <Box
            backgroundImage={`url(${game.background_image})`}
            backgroundSize="cover"
            backgroundPosition="center"
            opacity={GAME_DETAIL_BACKGROUND_OPACITY}
            width="100%"
            height="100%"
          />
        </Box>
      )}

      <Box position="relative" zIndex={1} padding={5}>
        <Button mb={4} onClick={() => navigate(-1)} variant="ghost">
          Back
        </Button>

        <Grid
          templateColumns={{ base: "1fr", md: "1fr 340px" }}
          gap={8}
          alignItems="start"
        >
          <GridItem>
            <Heading size="2xl" mb={4}>
              {game.name}
            </Heading>
            {game.background_image && (
              <Image
                src={game.background_image}
                borderRadius={10}
                width="100%"
                mb={6}
              />
            )}
            <Heading size="md" mb={2}>
              About
            </Heading>
            <Text whiteSpace="pre-line" color="gray.200">
              {game.description_raw}
            </Text>
          </GridItem>

          <GridItem>
            <SimpleGrid columns={2} spacing={5}>
              <Field label="Platforms">
                {(game.parent_platforms ?? [])
                  .map((p) => p.platform.name)
                  .join(", ") || "-"}
              </Field>
              <Field label="Metascore">
                <Text
                  color={
                    game.metacritic > 75
                      ? "green.400"
                      : game.metacritic > 60
                        ? "yellow.400"
                        : "red.400"
                  }
                  fontWeight="bold"
                >
                  {game.metacritic ?? "-"}
                </Text>
              </Field>
              <Field label="Genres">
                {(game.genres ?? []).map((g) => g.name).join(", ") || "-"}
              </Field>
              <Field label="Release date">{game.released || "-"}</Field>
              <Field label="Publishers">
                {(game.publishers ?? []).map((p) => p.name).join(", ") || "-"}
              </Field>
              <Field label="Developers">
                {(game.developers ?? []).map((d) => d.name).join(", ") || "-"}
              </Field>
              <Field label="Playtime">
                {game.playtime ? `${game.playtime} hours` : "-"}
              </Field>
              <Field label="ESRB">{game.esrb_rating?.name ?? "-"}</Field>
            </SimpleGrid>

            <Button
              mt={6}
              leftIcon={isWishlisted ? <FaHeart /> : <FaRegHeart />}
              colorScheme={isWishlisted ? "red" : "blue"}
              variant={isWishlisted ? "solid" : "outline"}
              isLoading={isWishlistSaving}
              onClick={toggleWishlist}
            >
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </Button>

            {game.website && (
              <Stack mt={6}>
                <Field label="Website">
                  <Text
                    as="a"
                    href={game.website}
                    target="_blank"
                    rel="noreferrer"
                    color="blue.300"
                    noOfLines={1}
                  >
                    {game.website}
                  </Text>
                </Field>
              </Stack>
            )}

            {(() => {
              const platformsWithReqs = (game.platforms ?? []).filter((p) => {
                const requirements = p.requirements_en ?? p.requirements;
                return (
                  requirements &&
                  (requirements.minimum || requirements.recommended)
                );
              });

              if (platformsWithReqs.length === 0) return null;

              return (
                <Box mt={8}>
                  <Heading size="md" mb={3}>
                    System Requirements
                  </Heading>
                  <Stack spacing={5}>
                    {platformsWithReqs.map((p) => {
                      const requirements = p.requirements_en ?? p.requirements!;

                      return (
                        <Box key={p.platform.id}>
                          <Heading
                            size="sm"
                            mb={2}
                            pb={1}
                            borderBottomWidth="1px"
                            borderColor="whiteAlpha.300"
                          >
                            {p.platform.name}
                          </Heading>
                          {requirements.minimum && (
                            <Box mb={3}>
                              <Text
                                color="gray.400"
                                fontSize="sm"
                                fontWeight="semibold"
                                mb={1}
                              >
                                Minimum
                              </Text>
                              <Text fontSize="sm" whiteSpace="pre-line">
                                {requirements.minimum.replace(
                                  /^Minimum:\s*/i,
                                  "",
                                )}
                              </Text>
                            </Box>
                          )}
                          {requirements.recommended && (
                            <Box>
                              <Text
                                color="gray.400"
                                fontSize="sm"
                                fontWeight="semibold"
                                mb={1}
                              >
                                Recommended
                              </Text>
                              <Text fontSize="sm" whiteSpace="pre-line">
                                {requirements.recommended.replace(
                                  /^Recommended:\s*/i,
                                  "",
                                )}
                              </Text>
                            </Box>
                          )}
                        </Box>
                      );
                    })}
                  </Stack>
                </Box>
              );
            })()}
          </GridItem>
        </Grid>

        {game.tags && game.tags.length > 0 && (
          <Box mt={8}>
            <Heading size="md" mb={3}>
              Tags
            </Heading>
            <Wrap>
              {game.tags.slice(0, 20).map((tag) => (
                <WrapItem key={tag.id}>
                  <Tag size="md" variant="subtle">
                    {tag.name}
                  </Tag>
                </WrapItem>
              ))}
            </Wrap>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default GameDetailPage;
