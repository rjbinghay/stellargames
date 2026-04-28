import {
  Avatar,
  Box,
  HStack,
  IconButton,
  Image,
  Link,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  SimpleGrid,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { useState } from "react";
import { BsSearch } from "react-icons/bs";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import useGenres, { Genre } from "../hooks/useGenres";
import useAvatarUrl from "../hooks/useAvatarUrl";
import { useAuth } from "../services/AuthContext";
import getCroppedImageUrl from "../services/image-url";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";
import LiveGameSearchBox from "./LiveGameSearchBox";
import { fonts } from "../config/fonts";

interface Props {
  onHome: () => void;
  onSelectGenre: (genre: Genre) => void;
  onDiscover: () => void;
  onTopRated: () => void;
  onNewReleases: () => void;
  onSearch: (searchString: string) => void;
  selectedGenre: Genre | null;
}

const SecondaryNav = ({
  onHome,
  onSelectGenre,
  onDiscover,
  onTopRated,
  onNewReleases,
  onSearch,
  selectedGenre,
}: Props) => {
  const { data: genres } = useGenres();
  const { user, logout } = useAuth();
  const [isGenresOpen, setIsGenresOpen] = useState(false);
  const searchModal = useDisclosure();
  const navigate = useNavigate();
  const avatarUrl = useAvatarUrl(user?.avatar_updated_at);

  const linkProps = {
    fontFamily: fonts.display,
    fontWeight: "700",
    letterSpacing: "0.04em",
    fontSize: "sm",
    color: "whiteAlpha.900",
    cursor: "pointer",
    whiteSpace: "nowrap" as const,
    _hover: { color: "white", textDecoration: "underline" },
  };

  const handleSearch = (searchString: string) => {
    searchModal.onClose();
    onSearch(searchString);
  };

  const navigateToProfile = () => {
    rotateStoredBackgroundImage("auth");
    navigate("/profile");
  };

  return (
    <>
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
        {/* <Link as={RouterLink} to="/wishlist" {...linkProps}>
          Wishlist
        </Link> */}
        <Link as={RouterLink} to="/recently-viewed" {...linkProps}>
          Recently Viewed
        </Link>

        <IconButton
          aria-label="Search games"
          icon={<BsSearch />}
          size="sm"
          variant="ghost"
          onClick={searchModal.onOpen}
        />
        {user ? (
          <Menu>
            <MenuButton as={Link} {...linkProps}>
              <HStack spacing={2}>
                <Avatar
                  size="xs"
                  name={`${user.firstname} ${user.lastname}`}
                  src={avatarUrl}
                  bgColor="orange.400"
                />
                <Text>{user.firstname}</Text>
              </HStack>
            </MenuButton>
            <MenuList>
              <MenuItem onClick={navigateToProfile}>Profile</MenuItem>
              <MenuItem as={RouterLink} to="/wishlist">
                Wishlist
              </MenuItem>
              <MenuItem onClick={logout} color="red.400">
                Sign Out
              </MenuItem>
            </MenuList>
          </Menu>
        ) : (
          <>
            <Link as={RouterLink} to="/login" {...linkProps}>
              Sign In
            </Link>
            <Link as={RouterLink} to="/register" {...linkProps}>
              Sign Up
            </Link>
          </>
        )}
      </HStack>
      <Modal
        isOpen={searchModal.isOpen}
        onClose={searchModal.onClose}
        size="xl"
        // isCentered
      >
        <ModalOverlay bg="blackAlpha.700" backdropFilter="blur(5px)" />
        <ModalContent bg="gray.900" color="whiteAlpha.900">
          <ModalHeader>Search Games</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <LiveGameSearchBox
              onSearch={handleSearch}
              onSelect={searchModal.onClose}
            />
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default SecondaryNav;
