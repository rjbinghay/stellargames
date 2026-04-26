import {
  Avatar,
  Box,
  Grid,
  HStack,
  IconButton,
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
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { ReactNode } from "react";
import { BsSearch } from "react-icons/bs";
import { FiChevronDown } from "react-icons/fi";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import useAvatarUrl from "../hooks/useAvatarUrl";
import { useAuth } from "../services/AuthContext";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";
import LiveGameSearchBox from "./LiveGameSearchBox";

interface Prop {
  onSearch: (searchString: string) => void;
  secondaryNav?: ReactNode;
}

const NavBar = ({ onSearch, secondaryNav }: Prop) => {
  const { user, logout } = useAuth();
  const searchModal = useDisclosure();
  const navigate = useNavigate();
  // const username = user?.email.split("@")[0] ?? "";
  const username = user?.firstname;
  const avatarUrl = useAvatarUrl(user?.avatar_updated_at);

  const navigateToAuthPage = (path: "/login" | "/register") => {
    rotateStoredBackgroundImage("auth");
    navigate(path);
  };

  const navigateToProfile = () => {
    rotateStoredBackgroundImage("auth");
    navigate("/profile");
  };

  const navigateHome = () => {
    rotateStoredBackgroundImage("app");
    navigate("/");
  };

  const handleSearch = (searchString: string) => {
    searchModal.onClose();
    onSearch(searchString);
  };

  return (
    <Grid
      templateColumns={{ base: "1fr", lg: "200px minmax(0, 1fr) auto" }}
      alignItems={{ base: "center", lg: "end" }}
      gap={{ base: 3, lg: 10 }}
      paddingX={{ base: "10px", lg: 5 }}
      paddingY="25px"
    >
      <Link
        as={RouterLink}
        to="/"
        display="inline-flex"
        alignItems="center"
        justifySelf={{ base: "center", lg: "start" }}
        onClick={navigateHome}
        _hover={{ textDecoration: "none" }}
      >
        <Box lineHeight="1" display="flex" alignItems="baseline" gap={1}>
          <Text
            color="white"
            fontFamily="'Orbitron', sans-serif"
            fontWeight="800"
            fontSize={{ base: "2xl", md: "3xl" }}
            letterSpacing="0.16em"
            lineHeight="1"
          >
            STELLAR
          </Text>
          {/* <Text
            color="whiteAlpha.700"
            fontFamily="'Orbitron', sans-serif"
            fontWeight="700"
            fontSize={{ base: "sm", md: "md" }}
            letterSpacing="0.16em"
            lineHeight="1"
          >
            GAMES.com
          </Text> */}
        </Box>
      </Link>

      <HStack width="100%" minW={0} spacing={4}>
        <Box flex="1" minW={0}>
          {secondaryNav}
          {/* <InputSearchBox onSearch={onSearch} /> */}
        </Box>
        <IconButton
          aria-label="Search games"
          icon={<BsSearch />}
          size="sm"
          variant="ghost"
          onClick={searchModal.onOpen}
        />
      </HStack>

      <HStack
        spacing={4}
        whiteSpace="nowrap"
        justifySelf={{ base: "center", lg: "end" }}
        alignSelf={{ base: "center", lg: "end" }}
        alignItems={{ base: "center", lg: "flex-end" }}
        pb={{ base: 0, lg: 0.2 }}
      >
        {user ? (
          <Menu>
            <MenuButton
              as={Link}
              cursor="pointer"
              fontWeight="medium"
              _hover={{ textDecoration: "none" }}
            >
              <HStack spacing={2}>
                <Avatar
                  size="sm"
                  name={`${user.firstname} ${user.lastname}`}
                  src={avatarUrl}
                  fontFamily="orbtron, sans-serif"
                  bgColor="orange.400"
                />
                <Text>{username}</Text>
                <FiChevronDown />
              </HStack>
            </MenuButton>
            <MenuList>
              <MenuItem onClick={navigateToProfile}>Profile</MenuItem>
              <MenuItem>Favorites</MenuItem>
              <MenuItem>Wishlist</MenuItem>
              <MenuItem onClick={logout} color="red.400">
                Sign Out
              </MenuItem>
            </MenuList>
          </Menu>
        ) : (
          <>
            <Link
              fontWeight="medium"
              cursor="pointer"
              fontFamily="orbitron, sans-serif"
              onClick={() => navigateToAuthPage("/login")}
            >
              Sign In
            </Link>
            <Link
              fontWeight="medium"
              cursor="pointer"
              fontFamily="orbitron, sans-serif"
              onClick={() => navigateToAuthPage("/register")}
            >
              Sign up
            </Link>
          </>
        )}
      </HStack>
      <Modal
        isOpen={searchModal.isOpen}
        onClose={searchModal.onClose}
        isCentered
      >
        <ModalOverlay />
        <ModalContent bg="gray.900">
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
    </Grid>
  );
};

export default NavBar;
