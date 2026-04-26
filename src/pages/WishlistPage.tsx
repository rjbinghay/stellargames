import { Box, Button, Heading, Stack, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const WishlistPage = () => {
  const navigate = useNavigate();

  return (
    <Box px={5} py={8}>
      <Stack spacing={4} maxW="720px">
        <Heading size="lg">Wishlist</Heading>
        <Text color="gray.300">
          Games you save for later will appear here. This page is ready for the
          next step: adding a wishlist button to each game card and detail page.
        </Text>
        <Button alignSelf="flex-start" colorScheme="blue" onClick={() => navigate("/")}>
          Browse Games
        </Button>
      </Stack>
    </Box>
  );
};

export default WishlistPage;
