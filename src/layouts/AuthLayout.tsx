import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Outlet, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import useRandomGameBackground from "../hooks/useRandomGameBackground";

// ── Tweak this value (0 = invisible, 1 = fully opaque) ──────────────────────
const BG_OPACITY = 0.1;
// ────────────────────────────────────────────────────────────────────────────

const AuthLayout = () => {
  const navigate = useNavigate();
  const bgImage = useRandomGameBackground();

  return (
    <>
      {bgImage && (
        <Box
          position="fixed"
          inset={0}
          backgroundImage={`url(${bgImage})`}
          backgroundSize="cover"
          backgroundPosition="center"
          opacity={BG_OPACITY}
          zIndex={0}
          pointerEvents="none"
        />
      )}
      <Grid
        position="relative"
        zIndex={1}
        templateAreas={`"nav" "main"`}
        templateColumns="1fr"
      >
        <GridItem area="nav">
          <NavBar onSearch={() => navigate("/")} />
        </GridItem>
        <GridItem area="main">
          <Outlet />
        </GridItem>
      </Grid>
    </>
  );
};

export default AuthLayout;
