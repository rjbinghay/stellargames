import { Badge } from "@chakra-ui/react";

interface Prop {
  score: number;
}

const GameScore = ({ score }: Prop) => {
  const color = score > 90 ? "green" : score > 85 ? "yellow" : "orange";
  return (
    <Badge colorScheme={color} fontSize="14px" paddingX="2" borderRadius="4px">
      {score}
    </Badge>
  );
};

export default GameScore;
