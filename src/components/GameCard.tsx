import {
  Box,
  Button,
  Card,
  CardBody,
  Divider,
  Heading,
  HStack,
  Image,
  Text,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Game } from "../hooks/useGames";
import GamePlatform from "./GamePlatform";
import GameScore from "./GameScore";
import getCroppedImageUrl from "../services/image-url";
import useScreenshots from "../hooks/useScreenshots";
import useMovies from "../hooks/useMovies";

const MAX_PAGES = 5;

interface Prop {
  game: Game;
}

type MediaItem =
  | { kind: "video"; key: string; videoSrc: string; posterSrc: string }
  | { kind: "image"; key: string; imageSrc: string };

const GameCard = ({ game }: Prop) => {
  const [isHovering, setIsHovering] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const screenshots = useScreenshots(game.id);
  const movies = useMovies(game.id);

  const videoItem: MediaItem | null = movies[0]
    ? {
        kind: "video",
        key: `video-${movies[0].id}`,
        videoSrc: movies[0].data["480"],
        posterSrc: movies[0].preview,
      }
    : null;

  const imageItems: MediaItem[] = screenshots.map((s) => ({
    kind: "image",
    key: `img-${s.id}`,
    imageSrc: s.image,
  }));

  const mediaItems: MediaItem[] = (
    videoItem ? [videoItem, ...imageItems] : imageItems
  ).slice(0, MAX_PAGES);

  const showingMedia = isHovering && mediaItems.length > 0;
  const videoActive =
    showingMedia && mediaItems[activeIndex]?.kind === "video";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (videoActive) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [videoActive]);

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
    <Box position="relative" width="100%">
      <Card
        position={isHovering ? "absolute" : "relative"}
        top={0}
        left={0}
        right={0}
        zIndex={isHovering ? 10 : 1}
        borderRadius={10}
        overflow="hidden"
        transform={isHovering ? "scale(1.03)" : undefined}
        transformOrigin="center top"
        transition="transform 0.15s ease-out, box-shadow 0.15s ease-out"
        boxShadow={
          isHovering ? "0 10px 25px rgba(0, 0, 0, 0.5)" : undefined
        }
      >
        <Box
          position="relative"
          onMouseEnter={() => setIsHovering(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <Image
            src={getCroppedImageUrl(game.background_image)}
            width="100%"
            height="auto"
          />
          {mediaItems.map((item, i) => {
            const active = showingMedia && i === activeIndex;
            if (item.kind === "video") {
              return (
                <Box
                  key={item.key}
                  position="absolute"
                  top={0}
                  left={0}
                  width="100%"
                  height="100%"
                  opacity={active ? 1 : 0}
                  pointerEvents="none"
                >
                  <video
                    ref={videoRef}
                    src={item.videoSrc}
                    poster={item.posterSrc}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              );
            }
            return (
              <Image
                key={item.key}
                src={getCroppedImageUrl(item.imageSrc)}
                position="absolute"
                top={0}
                left={0}
                width="100%"
                height="100%"
                objectFit="cover"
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
        <CardBody
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={handleMouseLeave}
        >
          <Heading
            as={RouterLink}
            to={`/games/${game.slug}`}
            fontSize="xl"
            noOfLines={2}
            minH="2.4em"
            _hover={{ textDecoration: "underline" }}
          >
            {game.name}
          </Heading>
          <HStack justify="space-between">
            <GamePlatform
              platform={(game.parent_platforms ?? []).map((p) => p.platform)}
            />
            <GameScore score={game.metacritic} />
          </HStack>
          {isHovering && (
            <Box mt={3}>
              <Divider />
              <HStack justify="space-between" py={2}>
                <Text color="gray.400">Release date:</Text>
                <Text>{game.released || "—"}</Text>
              </HStack>
              <Divider />
              <HStack justify="space-between" py={2} align="start">
                <Text color="gray.400">Genres:</Text>
                <Text textAlign="right">
                  {game.genres && game.genres.length > 0
                    ? game.genres.map((g) => g.name).join(", ")
                    : "—"}
                </Text>
              </HStack>
              <Divider mb={3} />
              <Button
                as={RouterLink}
                to={`/games/${game.slug}`}
                width="100%"
                colorScheme="gray"
              >
                Show more details
              </Button>
            </Box>
          )}
        </CardBody>
      </Card>
    </Box>
  );
};

export default GameCard;
