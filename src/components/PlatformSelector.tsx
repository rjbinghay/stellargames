import {
  Button,
  Menu,
  MenuButton,
  MenuIcon,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";

import { BsChevronDown } from "react-icons/bs";
import usePlatformList, { Platform } from "../hooks/usePlatformsList";

interface Props {
  onSelectPlatform: (platform: Platform) => void;
  selectedPlatform: Platform | null;
}

const PlatformSelector = ({ selectedPlatform, onSelectPlatform }: Props) => {
  const { data, error } = usePlatformList();

  if (error) return null;
  return (
    <Menu>
      <MenuButton as={Button} rightIcon={<BsChevronDown />}>
        {selectedPlatform?.name || "Platforms"}
      </MenuButton>
      <MenuList>
        {data.map((data) => (
          <MenuItem onClick={() => onSelectPlatform(data)} key={data.id}>
            {data.name}
          </MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default PlatformSelector;
