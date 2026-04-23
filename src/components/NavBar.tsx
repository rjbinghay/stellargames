import {
  HStack,
  Image,
  Link,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import { useAuth } from "../context/AuthContext";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";
import ColorModeSwitch from "./ColorModeSwitch";
import InputSearchBox from "./InputSearchBox";

interface Prop {
  onSearch: (searchString: string) => void;
}

const NavBar = ({ onSearch }: Prop) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navigateToAuthPage = (path: "/login" | "/register") => {
    rotateStoredBackgroundImage("auth");
    navigate(path);
  };

  const navigateHome = () => {
    rotateStoredBackgroundImage("app");
    navigate("/");
  };

  return (
    <HStack justifyContent="space-between" padding="10px">
      <Link
        as={RouterLink}
        to="/"
        display="inline-flex"
        alignItems="center"
        onClick={navigateHome}
      >
        <Image src={logo} height="60px" width="auto" objectFit="contain" />
      </Link>
      <InputSearchBox onSearch={onSearch} />
      <HStack spacing={4} whiteSpace="nowrap">
        <ColorModeSwitch />
        {user ? (
          <Menu>
            <MenuButton
              as={Link}
              cursor="pointer"
              fontWeight="medium"
              _hover={{ textDecoration: "none" }}
            >
              {user.firstName} <FiChevronDown style={{ display: "inline" }} />
            </MenuButton>
            <MenuList>
              <MenuItem>Profile</MenuItem>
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
              onClick={() => navigateToAuthPage("/login")}
            >
              Sign In
            </Link>
            <Link
              fontWeight="medium"
              cursor="pointer"
              onClick={() => navigateToAuthPage("/register")}
            >
              Sign Up
            </Link>
          </>
        )}
      </HStack>
    </HStack>
  );
};

export default NavBar;
