import { Heading } from "@chakra-ui/react";
import { GameQuery } from "../types";

interface Prop {
  gameQuery: GameQuery;
  prefix?: string;
  suffix?: string;
}
const GameHeading = ({ gameQuery, prefix, suffix = "Games" }: Prop) => {
  const titleParts = [
    prefix,
    gameQuery.platform?.name,
    gameQuery.genre?.name,
    gameQuery.tag?.name,
    suffix,
  ].filter(Boolean);

  return (
    <Heading size="3xl" paddingLeft={5} marginBottom={5}>
      {titleParts.join(" ")}
    </Heading>
  );
};

export default GameHeading;
