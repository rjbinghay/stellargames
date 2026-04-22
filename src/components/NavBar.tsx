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
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.webp";
import ColorModeSwitch from "./ColorModeSwitch";
import InputSearchBox from "./InputSearchBox";
import { useAuth } from "../context/AuthContext";

interface Prop {
  onSearch: (searchString: string) => void;
}

const NavBar = ({ onSearch }: Prop) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <HStack justifyContent="space-between" padding="10px">
      <Image src={logo} boxSize="60px" />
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
              onClick={() => navigate("/login")}
            >
              Sign In
            </Link>
            <Link
              fontWeight="medium"
              cursor="pointer"
              onClick={() => navigate("/register")}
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
