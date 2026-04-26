import {
  Box,
  HStack,
  Image,
  Link,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  SimpleGrid,
} from "@chakra-ui/react";
import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import useGenres, { Genre } from "../hooks/useGenres";
import getCroppedImageUrl from "../services/image-url";

interface Props {
  onHome: () => void;
  onSelectGenre: (genre: Genre) => void;
  onDiscover: () => void;
  onTopRated: () => void;
  onNewReleases: () => void;
  selectedGenre: Genre | null;
}

const SecondaryNav = ({
  onHome,
  onSelectGenre,
  onDiscover,
  onTopRated,
  onNewReleases,
  selectedGenre,
}: Props) => {
  const { data: genres } = useGenres();
  const [isGenresOpen, setIsGenresOpen] = useState(false);

  const linkProps = {
    fontFamily: "orbitron, sans-serif",
    fontWeight: "700",
    letterSpacing: "0.04em",
    fontSize: "sm",
    color: "whiteAlpha.900",
    cursor: "pointer",
    whiteSpace: "nowrap" as const,
    _hover: { color: "white", textDecoration: "underline" },
  };

  return (
    <HStack
      as="nav"
      spacing={{ base: 4, md: 6 }}
      overflowX="auto"
      justify={{ base: "flex-start", lg: "center" }}
    >
      <Link as="button" type="button" {...linkProps} onClick={onHome}>
        Home
      </Link>
      <Box
        onMouseEnter={() => setIsGenresOpen(true)}
        onMouseLeave={() => setIsGenresOpen(false)}
      >
        <Menu isOpen={isGenresOpen} gutter={8}>
          <MenuButton as={Link} {...linkProps}>
            Genres
          </MenuButton>
          <MenuList
            bg="gray.900"
            borderColor="whiteAlpha.200"
            boxShadow="0 18px 40px rgba(0, 0, 0, 0.45)"
            maxH="420px"
            minW={{ base: "260px", md: "520px" }}
            overflowY="auto"
            p={3}
            onMouseEnter={() => setIsGenresOpen(true)}
            onMouseLeave={() => setIsGenresOpen(false)}
          >
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={1}>
              {genres.map((genre) => (
                <MenuItem
                  key={genre.id}
                  bg="transparent"
                  borderRadius="md"
                  fontWeight={
                    genre.id === selectedGenre?.id ? "bold" : "normal"
                  }
                  onClick={() => {
                    onSelectGenre(genre);
                    setIsGenresOpen(false);
                  }}
                  _hover={{ bg: "whiteAlpha.200" }}
                >
                  <HStack spacing={3}>
                    <Image
                      boxSize="28px"
                      borderRadius={6}
                      src={getCroppedImageUrl(genre.image_background)}
                      objectFit="cover"
                    />
                    <Box>{genre.name}</Box>
                  </HStack>
                </MenuItem>
              ))}
            </SimpleGrid>
          </MenuList>
        </Menu>
      </Box>
      <Link as="button" type="button" {...linkProps} onClick={onDiscover}>
        Discover
      </Link>
      <Link as="button" type="button" {...linkProps} onClick={onTopRated}>
        Top Rated
      </Link>
      <Link as="button" type="button" {...linkProps} onClick={onNewReleases}>
        New Releases
      </Link>
      <Link as={RouterLink} to="/wishlist" {...linkProps}>
        Wishlist
      </Link>
      <Link as={RouterLink} to="/recently-viewed" {...linkProps}>
        Recently Viewed
      </Link>
    </HStack>
  );
};

export default SecondaryNav;
