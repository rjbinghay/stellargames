import { Box, HStack, Link, Text, VStack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const SiteFooter = () => (
  <Box as="footer" px={{ base: 4, lg: 5 }} py={8} mt={8}>
    <VStack spacing={3}>
      <HStack spacing={5} wrap="wrap" justify="center">
        <Link as={RouterLink} to="/" color="whiteAlpha.800">
          Home
        </Link>
        <Link as={RouterLink} to="/terms" color="whiteAlpha.800">
          Terms
        </Link>
        <Link as={RouterLink} to="/privacy" color="whiteAlpha.800">
          Privacy
        </Link>
        <Link as={RouterLink} to="/forgot-password" color="whiteAlpha.800">
          Account Help
        </Link>
      </HStack>
      <Text color="whiteAlpha.600" fontSize="sm" textAlign="center">
        © {new Date().getFullYear()} Stellar Games. Game data and media belong to
        their respective owners.
      </Text>
    </VStack>
  </Box>
);

export default SiteFooter;
