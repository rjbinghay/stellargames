import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { AUTH_BACKGROUND_OPACITY } from "../config/background";
import useRandomGameBackground from "../hooks/useRandomGameBackground";

const AuthLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bgImage = useRandomGameBackground("auth", location.pathname);

  return (
    <>
      {bgImage && (
        <Box
          position="fixed"
          inset={0}
          backgroundImage={`url(${bgImage})`}
          backgroundSize="cover"
          backgroundPosition="center"
          opacity={AUTH_BACKGROUND_OPACITY}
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
