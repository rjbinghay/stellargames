import { Button, Heading, HStack, Image, List, ListItem, Skeleton } from "@chakra-ui/react";
import useGenres, { Genre } from "../hooks/useGenres";
import getCroppedImageUrl from "../services/image-url";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ selectedGenre, onSelectGenre }: Props) => {
  const { data, isLoading } = useGenres();

  const skeletons: number[] = Array.from({ length: 50 }, (_, i) => i + 1);

  return (
    <>
      <Heading fontSize="3xl" marginBottom={3} marginTop={2}>
        Genres
      </Heading>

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
                src={getCroppedImageUrl(val.image_background)}
                objectFit="cover"
              />
              <Button
                onClick={() => onSelectGenre(val)}
                variant="link"
                fontSize="xl"
                fontWeight={val.id === selectedGenre?.id ? "bold" : "normal"}
                color={val.id === selectedGenre?.id ? "white" : "whiteAlpha.900"}
                _hover={{ color: "white" }}
                _active={{ color: "white" }}
                whiteSpace="normal"
                textAlign="left"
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
