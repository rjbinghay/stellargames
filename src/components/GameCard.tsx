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
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Game } from "../hooks/useGames";
import GamePlatform from "./GamePlatform";
import GameScore from "./GameScore";
import getCroppedImageUrl from "../services/image-url";

const MAX_PAGES = 4; // Max number of media items (screenshots/movies) to cycle through on hover

interface Prop {
  game: Game;
}

type MediaItem = { key: string; imageSrc: string };

const GameCard = ({ game }: Prop) => {
  const [isHovering, setIsHovering] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const imageItems: MediaItem[] = (game.short_screenshots ?? []).map((s) => ({
    key: `img-${s.id}`,
    imageSrc: s.image,
  }));

  // Movies are disabled for now; cards rotate through short screenshots only.
  const mediaItems: MediaItem[] = imageItems.slice(0, MAX_PAGES);

  const showingMedia = isHovering && mediaItems.length > 0;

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
        boxShadow={isHovering ? "0 10px 25px rgba(0, 0, 0, 0.5)" : undefined}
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
            to={`/games/${game.id}`}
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
                to={`/games/${game.id}`}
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
