import {
  HStack,
  Image,
  List,
  ListItem,
  Skeleton,
  Text,
} from "@chakra-ui/react";
import useGenres from "../hooks/useGenres";

const GenreList = () => {
  const { data, isLoading } = useGenres();
  //   const skeletons = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11];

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
              <Text fontSize="xl">{val.name}</Text>
            </HStack>
          </ListItem>
        ))}
      </List>
    </>
  );
};

export default GenreList;
