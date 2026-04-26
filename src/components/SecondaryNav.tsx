import { Box, Button, HStack, Link } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

interface Props {
  onHome: () => void;
  onDiscover: () => void;
  onTopRated: () => void;
  onNewReleases: () => void;
}

const SecondaryNav = ({
  onHome,
  onDiscover,
  onTopRated,
  onNewReleases,
}: Props) => {
  const buttonProps = {
    size: "sm" as const,
    variant: "ghost" as const,
    fontFamily: "orbitron, sans-serif",
    fontWeight: "700",
    letterSpacing: "0.04em",
  };

  return (
    <Box px={{ base: 3, lg: 5 }} pb={5}>
      <HStack
        as="nav"
        spacing={{ base: 1, md: 3 }}
        overflowX="auto"
        justify={{ base: "flex-start", lg: "center" }}
        py={2}
        borderTopWidth="1px"
        borderBottomWidth="1px"
        borderColor="whiteAlpha.200"
      >
        <Button {...buttonProps} onClick={onHome}>
          Home
        </Button>
        <Button {...buttonProps} onClick={onDiscover}>
          Discover
        </Button>
        <Button {...buttonProps} onClick={onTopRated}>
          Top Rated
        </Button>
        <Button {...buttonProps} onClick={onNewReleases}>
          New Releases
        </Button>
        <Link as={RouterLink} to="/wishlist" _hover={{ textDecoration: "none" }}>
          <Button {...buttonProps}>Wishlist</Button>
        </Link>
        <Link
          as={RouterLink}
          to="/recently-viewed"
          _hover={{ textDecoration: "none" }}
        >
          <Button {...buttonProps}>Recently Viewed</Button>
        </Link>
      </HStack>
    </Box>
  );
};

export default SecondaryNav;
