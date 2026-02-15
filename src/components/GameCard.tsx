import { Card, CardBody, Heading, HStack, Image, Text } from "@chakra-ui/react";
import { Game } from "../hooks/useGames";
import GamePlatform from "./GamePlatform";
import GameScore from "./GameScore";

interface Prop {
  game: Game;
}

const GameCard = ({ game }: Prop) => {
  return (
    <>
      <Card borderRadius={10} overflow="hidden" width="300px">
        <Image src={game.background_image} />
        <CardBody>
          <Heading fontSize="xl">{game.name}</Heading>
          <HStack justify="space-between">
            <GamePlatform
              platform={game.parent_platforms.map((p) => p.platform)}
            />
            <GameScore score={game.metacritic} />
          </HStack>
        </CardBody>
      </Card>
    </>
  );
};

export default GameCard;
