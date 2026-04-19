import { Heading } from "@chakra-ui/react";
import { GameQuery } from "../types";

interface Prop {
  gameQuery: GameQuery;
}
const GameHeading = ({ gameQuery }: Prop) => {
  return (
    <Heading size="3xl" paddingLeft={5} marginBottom={5}>
      {gameQuery.platform?.name} {gameQuery.genre?.name} Games
    </Heading>
  );
};

export default GameHeading;
