import {
  Box,
  Heading,
  HStack,
  IconButton,
  Image,
  Stack,
  Text,
  Tooltip,
} from "@chakra-ui/react";
import { ReactNode, useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { Link as RouterLink, useNavigate, useOutletContext } from "react-router-dom";
import getCroppedImageUrl from "../services/image-url";
import { useAuth } from "../services/AuthContext";
import {
  addRecentlyViewedGame,
  RecentlyViewedGame,
} from "../utils/recentlyViewed";
import { isWishlistedGame, toggleWishlistGame } from "../utils/wishlist";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";
import { LayoutContext } from "../layouts/AppLayout";
import GamePlatform from "./GamePlatform";
import GameScore from "./GameScore";

const MAX_HOVER_IMAGES = 4;

interface Props {
  game: RecentlyViewedGame;
}

type MediaItem = { key: string; imageSrc: string };

const DetailRow = ({ label, value }: { label: string; value: ReactNode }) => (
  <HStack align="start" justify="space-between" spacing={3}>
    <Text color="gray.400" flexShrink={0} fontSize="xs" fontWeight="semibold">
      {label}
    </Text>
    <Box color="whiteAlpha.900" fontSize="xs" textAlign="right">
      {value}
    </Box>
  </HStack>
);

const GameCard = ({ game }: Props) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { setGameQuery } = useOutletContext<LayoutContext>();

  const handleTagClick = (e: React.MouseEvent, tag: { id: number; name: string; slug: string }) => {
    e.preventDefault();
    e.stopPropagation();
    rotateStoredBackgroundImage("app");
    setGameQuery({ genre: null, platform: null, sortOrder: null, searchText: null, tag });
    navigate("/");
  };
  const [isHovering, setIsHovering] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isWishlistSaving, setIsWishlistSaving] = useState(false);
  const mediaItems: MediaItem[] = (game.short_screenshots ?? [])
    .slice(0, MAX_HOVER_IMAGES)
    .map((screenshot) => ({
      key: `screenshot-${screenshot.id}`,
      imageSrc: screenshot.image,
    }));
  const showingMedia = isHovering && mediaItems.length > 0;
  const platforms = (game.parent_platforms ?? []).map((item) => item.platform);
  const genres =
    game.genres && game.genres.length > 0
      ? game.genres.map((genre) => genre.name).join(", ")
      : "-";

  useEffect(() => {
    let isMounted = true;

    if (!user) {
      setIsWishlisted(false);
      return;
    }

    isWishlistedGame(game.id)
      .then((result) => {
        if (isMounted) setIsWishlisted(result);
      })
      .catch(() => {
        if (isMounted) setIsWishlisted(false);
      });

    return () => {
      isMounted = false;
    };
  }, [game.id, user]);

  const rememberGame = () => {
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
  };

  const toggleWishlist = async (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mediaItems.length === 0) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(0.9999, ratio));
    const index = Math.floor(clamped * mediaItems.length);

    if (index !== activeIndex) setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setActiveIndex(0);
  };

  return (
    <Box
      as={RouterLink}
      to={`/games/${game.id}`}
      state={{ short_screenshots: game.short_screenshots ?? [] }}
      overflow="hidden"
      borderRadius="xl"
      borderWidth="1px"
      borderColor="whiteAlpha.200"
      bg="blackAlpha.300"
      position="relative"
      onClick={rememberGame}
      _hover={{
        bg: "blackAlpha.400",
        borderColor: "blue.300",
        textDecoration: "none",
      }}
    >
      <Tooltip
        label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <IconButton
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          icon={isWishlisted ? <FaHeart /> : <FaRegHeart />}
          position="absolute"
          top={2}
          right={2}
          zIndex={2}
          size="md"
          colorScheme={isWishlisted ? "red" : undefined}
          variant={isWishlisted ? "solid" : "ghost"}
          bg={isWishlisted ? undefined : "blackAlpha.600"}
          isLoading={isWishlistSaving}
          onClick={toggleWishlist}
        />
      </Tooltip>
      <Box
        position="relative"
        onMouseEnter={() => setIsHovering(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <Image
          src={getCroppedImageUrl(game.background_image)}
          alt={game.name}
          width="100%"
          height="auto"
        />
        {mediaItems.map((item, i) => {
          const active = showingMedia && i === activeIndex;

          return (
            <Image
              key={item.key}
              src={getCroppedImageUrl(item.imageSrc)}
              alt=""
              position="absolute"
              top={0}
              left={0}
              width="100%"
              height="100%"
              objectFit="contain"
              opacity={active ? 1 : 0}
              pointerEvents="none"
            />
          );
        })}
        {showingMedia && mediaItems.length > 1 && (
          <HStack
            position="absolute"
            bottom={2}
            left={2}
            right={2}
            spacing={1}
            pointerEvents="none"
          >
            {mediaItems.map((_, i) => (
              <Box
                key={i}
                flex="1"
                height="3px"
                borderRadius="full"
                bg={i === activeIndex ? "white" : "whiteAlpha.500"}
              />
            ))}
          </HStack>
        )}
      </Box>
      <Stack spacing={3} p={3}>
        <HStack align="start" justify="space-between" spacing={3}>
          <Heading fontSize="sm" lineHeight="1.35" noOfLines={2}>
            {game.name}
          </Heading>
          {game.metacritic ? <GameScore score={game.metacritic} /> : null}
        </HStack>
        <HStack justify="space-between">
          <Text color="gray.400" fontSize="xs" fontWeight="semibold">
            Platform
          </Text>
          {platforms.length > 0 ? (
            <GamePlatform platform={platforms} />
          ) : (
            <Text color="whiteAlpha.900" fontSize="xs">
              -
            </Text>
          )}
        </HStack>
        <DetailRow label="Release" value={game.released || "-"} />
        <DetailRow label="Genre" value={genres} />
        {/* {game.tags && game.tags.length > 0 && (
          <Box>
            <Text as="span" color="gray.400" fontSize="xs" fontWeight="semibold">
              Tags:{" "}
            </Text>
            {game.tags.slice(0, 5).map((tag, i) => (
              <Text
                key={tag.id}
                as="span"
                fontSize="xs"
                color="blue.300"
                cursor="pointer"
                _hover={{ textDecoration: "underline" }}
                onClick={(e) => handleTagClick(e, tag)}
              >
                {tag.name}{i < Math.min(game.tags!.length, 5) - 1 ? ", " : ""}
              </Text>
            ))}
          </Box>
        )} */}
      </Stack>
    </Box>
  );
};

export default GameCard;
