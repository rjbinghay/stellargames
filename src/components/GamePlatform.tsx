import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaLinux,
  FaAndroid,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendo } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import { HStack, Icon, Text } from "@chakra-ui/react";
import { ParentPlatform } from "../hooks/useGames";
import { IconType } from "react-icons/lib";

interface Prop {
  platform: ParentPlatform[];
}

const GamePlatform = ({ platform }: Prop) => {
  const iconMap: { [key: string]: IconType } = {
    pc: FaWindows,
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: SiNintendo,
    mac: FaApple,
    linux: FaLinux,
    android: FaAndroid,
    ios: MdPhoneIphone,
    web: BsGlobe,
  };
  return (
    <HStack marginY={2}>
      <>
        {platform.map((platform) => (
          <Icon
            as={iconMap[platform.slug]}
            color="grey"
            key={platform.id}
          ></Icon>
        ))}
      </>
    </HStack>
  );
};

export default GamePlatform;
