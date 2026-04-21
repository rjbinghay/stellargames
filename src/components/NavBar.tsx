import {
  HStack,
  Image,
  Link,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  useDisclosure,
} from "@chakra-ui/react";
import { FiChevronDown } from "react-icons/fi";
import logo from "../assets/logo.webp";
import ColorModeSwitch from "./ColorModeSwitch";
import InputSearchBox from "./InputSearchBox";
import LoginModal from "./LoginModal";
import { useAuth } from "../context/AuthContext";

interface Prop {
  onSearch: (searchString: string) => void;
}

const NavBar = ({ onSearch }: Prop) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { user, logout } = useAuth();

  return (
    <>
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
              <Link onClick={onOpen} fontWeight="medium" cursor="pointer">
                Sign In
              </Link>
              <Link fontWeight="medium" cursor="pointer">
                Sign Up
              </Link>
            </>
          )}
        </HStack>
      </HStack>
      <LoginModal isOpen={isOpen} onClose={onClose} />
    </>
  );
};

export default NavBar;
