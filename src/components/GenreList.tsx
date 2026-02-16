import {
  Button,
  HStack,
  Image,
  List,
  ListItem,
  Skeleton,
  Text,
} from "@chakra-ui/react";
import useGenres, { Genre } from "../hooks/useGenres";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ selectedGenre, onSelectGenre }: Props) => {
  const { data, isLoading } = useGenres();

  const skeletons: number[] = Array.from({ length: 50 }, (_, i) => i + 1);

  return (
    <>
      <List>
        {isLoading &&
          skeletons.map((skel) => (
            <ListItem key={skel} paddingY="5px">
              <Skeleton key={skel} height="20px" />
            </ListItem>
          ))}

        {data.map((val) => (
          <ListItem key={val.id} paddingY="5px">
            <HStack>
              <Image
                boxSize="32px"
                borderRadius={8}
                src={val.image_background}
              />
              <Button
                onClick={() => onSelectGenre(val)}
                variant="link"
                fontSize="xl"
                fontWeight={val.id === selectedGenre?.id ? "bold" : "normal"}
              >
                {val.name}
              </Button>
            </HStack>
          </ListItem>
        ))}
      </List>
    </>
  );
};

export default GenreList;
