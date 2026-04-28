import {
  Box,
  Button,
  Grid,
  GridItem,
  Heading,
  IconButton,
  Image,
  SimpleGrid,
  Spinner,
  Stack,
  Tag,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { GAME_DETAIL_BACKGROUND_OPACITY } from "../config/appConfig";
import useGame, { Rating, Store } from "../hooks/useGame";
import { useEffect, useRef, useState } from "react";
import { addRecentlyViewedGame } from "../utils/recentlyViewed";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { isWishlistedGame, toggleWishlistGame } from "../utils/wishlist";
import { useAuth } from "../services/AuthContext";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";
import { LayoutContext } from "../layouts/AppLayout";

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

const ratingBg = (title: string): string => {
  switch (title.toLowerCase()) {
    case "exceptional": return "green.400";
    case "recommended": return "blue.400";
    case "meh": return "yellow.400";
    case "skip": return "red.400";
    default: return "gray.400";
  }
};

const GameDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { game, error, isLoading } = useGame(id);
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const routeScreenshots: { id: number; image: string }[] = location.state?.short_screenshots ?? [];
  const { setGameQuery } = useOutletContext<LayoutContext>();

  const handleTagClick = (tag: { id: number; name: string; slug: string }) => {
    rotateStoredBackgroundImage("app");
    setGameQuery({ genre: null, platform: null, sortOrder: null, searchText: null, tag });
    navigate("/");
  };
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isWishlistSaving, setIsWishlistSaving] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showRequirements, setShowRequirements] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [descOverflows, setDescOverflows] = useState(false);
  const [reqsOverflows, setReqsOverflows] = useState(false);
  const descRef = useRef<HTMLDivElement>(null);
  const reqsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [game?.id]);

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

  useEffect(() => {
    if (descRef.current)
      setDescOverflows(descRef.current.scrollHeight > descRef.current.clientHeight);
  }, [game]);

  useEffect(() => {
    if (reqsRef.current)
      setReqsOverflows(reqsRef.current.scrollHeight > reqsRef.current.clientHeight);
  }, [game]);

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

  const images = [
    game.background_image,
    ...routeScreenshots.map((s) => s.image),
  ].filter(Boolean) as string[];

  const activeImage = images[activeImageIndex] ?? game.background_image;

  const goPrev = () => setActiveImageIndex((i) => (i - 1 + images.length) % images.length);
  const goNext = () => setActiveImageIndex((i) => (i + 1) % images.length);

  return (
    <Box position="relative">
      {activeImage && (
        <Box
          position="fixed"
          inset={0}
          zIndex={0}
          pointerEvents="none"
          bgGradient="linear(to-b, blackAlpha.300, blackAlpha.600)"
        >
          <Box
            backgroundImage={`url(${activeImage})`}
            backgroundSize="cover"
            backgroundPosition="center"
            opacity={GAME_DETAIL_BACKGROUND_OPACITY}
            width="100%"
            height="100%"
            transition="background-image 0.4s ease"
          />
        </Box>
      )}

      <Box position="relative" zIndex={1} padding={5}>
        {/* <Button mb={4} onClick={() => navigate(-1)} variant="ghost">
          Back
        </Button> */}

        <Grid
          templateColumns={{ base: "1fr", md: "1fr 340px" }}
          gap={8}
          alignItems="start"
        >
          <GridItem>
            <Heading size="2xl" mb={4}>
              {game.name}
            </Heading>
            {images.length > 0 && (
              <Box mb={6}>
                {/* Main image */}
                <Box position="relative" borderRadius={10} overflow="hidden">
                  <Image
                    src={activeImage}
                    alt={game.name}
                    width="100%"
                    height="auto"
                    transition="opacity 0.3s ease"
                  />
                  {images.length > 1 && (
                    <>
                      <IconButton
                        aria-label="Previous image"
                        icon={<FaChevronLeft />}
                        position="absolute"
                        left={2}
                        top="50%"
                        transform="translateY(-50%)"
                        size="sm"
                        bg="blackAlpha.600"
                        _hover={{ bg: "blackAlpha.800" }}
                        onClick={goPrev}
                      />
                      <IconButton
                        aria-label="Next image"
                        icon={<FaChevronRight />}
                        position="absolute"
                        right={2}
                        top="50%"
                        transform="translateY(-50%)"
                        size="sm"
                        bg="blackAlpha.600"
                        _hover={{ bg: "blackAlpha.800" }}
                        onClick={goNext}
                      />
                    </>
                  )}
                </Box>

                {/* Thumbnail strip */}
                {images.length > 1 && (
                  <Box
                    display="flex"
                    gap={2}
                    mt={2}
                    overflowX="auto"
                    pb={1}
                    css={{ "&::-webkit-scrollbar": { height: "4px" }, "&::-webkit-scrollbar-thumb": { background: "rgba(255,255,255,0.2)", borderRadius: "4px" } }}
                  >
                    {images.map((img, i) => (
                      <Box
                        key={i}
                        flexShrink={0}
                        cursor="pointer"
                        borderRadius={6}
                        overflow="hidden"
                        borderWidth="2px"
                        borderColor={i === activeImageIndex ? "blue.400" : "transparent"}
                        opacity={i === activeImageIndex ? 1 : 0.55}
                        _hover={{ opacity: 1 }}
                        transition="all 0.2s"
                        onClick={() => setActiveImageIndex(i)}
                      >
                        <Image
                          src={img}
                          alt={`Screenshot ${i + 1}`}
                          width="90px"
                          height="auto"
                        />
                      </Box>
                    ))}
                  </Box>
                )}
              </Box>
            )}

            <Heading size="md" mb={2}>About</Heading>
            <div
              ref={descRef}
              style={{
                maxHeight: showDescription ? "9999px" : "8em",
                overflow: "hidden",
                transition: "max-height 0.4s ease",
              }}
            >
              <Text whiteSpace="pre-line" color="gray.200">
                {game.description_raw}
              </Text>
            </div>
            {descOverflows && (
              <Button
                mt={2}
                mb={4}
                size="sm"
                variant="link"
                colorScheme="blue"
                onClick={() => setShowDescription((prev) => !prev)}
              >
                {showDescription ? "Show less" : "Show more"}
              </Button>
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

              const renderPlatform = (p: typeof platformsWithReqs[0]) => {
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
                        <Text color="gray.400" fontSize="sm" fontWeight="semibold" mb={1}>
                          Minimum
                        </Text>
                        <Text fontSize="sm" whiteSpace="pre-line">
                          {requirements.minimum.replace(/^Minimum:\s*/i, "")}
                        </Text>
                      </Box>
                    )}
                    {requirements.recommended && (
                      <Box>
                        <Text color="gray.400" fontSize="sm" fontWeight="semibold" mb={1}>
                          Recommended
                        </Text>
                        <Text fontSize="sm" whiteSpace="pre-line">
                          {requirements.recommended.replace(/^Recommended:\s*/i, "")}
                        </Text>
                      </Box>
                    )}
                  </Box>
                );
              };

              return (
                <Box mt={4}>
                  <Heading size="md" mb={3}>System Requirements</Heading>
                  <div
                    ref={reqsRef}
                    style={{
                      maxHeight: showRequirements ? "9999px" : "8em",
                      overflow: "hidden",
                      transition: "max-height 0.4s ease",
                    }}
                  >
                    <Stack spacing={5}>
                      {platformsWithReqs.map(renderPlatform)}
                    </Stack>
                  </div>
                  {reqsOverflows && (
                    <Button
                      mt={2}
                      size="sm"
                      variant="link"
                      colorScheme="blue"
                      onClick={() => setShowRequirements((prev) => !prev)}
                    >
                      {showRequirements ? "Show less" : "Show more"}
                    </Button>
                  )}
                </Box>
              );
            })()}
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

            {game.ratings && game.ratings.length > 0 && (
              <Box mt={6}>
                <Text color="gray.400" fontSize="sm" mb={2}>
                  Ratings
                </Text>
                <Stack spacing={2}>
                  {game.ratings.map((r: Rating) => (
                    <Box key={r.id}>
                      <Box display="flex" justifyContent="space-between" mb={1}>
                        <Text fontSize="sm" textTransform="capitalize">
                          {r.title}
                        </Text>
                        <Text fontSize="sm" color="gray.400">
                          {r.percent}%
                        </Text>
                      </Box>
                      <Box bg="whiteAlpha.200" borderRadius="full" h="6px">
                        <Box
                          bg={ratingBg(r.title)}
                          h="6px"
                          borderRadius="full"
                          width={`${r.percent}%`}
                          transition="width 0.4s ease"
                        />
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            )}

            {game.stores && game.stores.length > 0 && (
              <Box mt={6}>
                <Text color="gray.400" fontSize="sm" mb={2}>
                  Where to Buy
                </Text>
                <Wrap>
                  {game.stores.map((s: Store) => {
                    const href = s.url || `https://${s.store.domain}`;
                    return (
                      <WrapItem key={s.id}>
                        <Tag
                          as="a"
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          size="md"
                          colorScheme="blue"
                          variant="outline"
                          cursor="pointer"
                          _hover={{ bg: "blue.900" }}
                        >
                          {s.store.name}
                        </Tag>
                      </WrapItem>
                    );
                  })}
                </Wrap>
              </Box>
            )}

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

            {game.tags && game.tags.length > 0 && (
              <Box mt={6}>
                <Text color="gray.400" fontSize="sm" mb={2}>
                  Tags
                </Text>
                <Wrap>
                  {game.tags.slice(0, 20).map((tag) => (
                    <WrapItem key={tag.id}>
                      <Tag
                        size="md"
                        variant="subtle"
                        cursor="pointer"
                        _hover={{ bg: "blue.700", color: "white" }}
                        onClick={() => handleTagClick(tag)}
                      >
                        {tag.name}
                      </Tag>
                    </WrapItem>
                  ))}
                </Wrap>
              </Box>
            )}

          </GridItem>
        </Grid>
      </Box>
    </Box>
  );
};

export default GameDetailPage;
