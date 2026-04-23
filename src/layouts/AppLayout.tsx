import { Box, Grid, GridItem, Show } from "@chakra-ui/react";
import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import GenreList from "../components/GenreList";
import { APP_BACKGROUND_OPACITY } from "../config/background";
import useRandomGameBackground from "../hooks/useRandomGameBackground";
import { GameQuery } from "../types";
import { rotateStoredBackgroundImage } from "../utils/backgroundImage";

export interface LayoutContext {
  gameQuery: GameQuery;
  setGameQuery: (q: GameQuery) => void;
}

const AppLayout = () => {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);
  const navigate = useNavigate();
  const location = useLocation();
  const bgImage = useRandomGameBackground("app", location.pathname);
  const isGameDetailRoute = location.pathname.startsWith("/games/");

  const context: LayoutContext = { gameQuery, setGameQuery };

  return (
    <>
      {bgImage && !isGameDetailRoute && (
        <Box
          position="fixed"
          inset={0}
          backgroundImage={`url(${bgImage})`}
          backgroundSize="cover"
          backgroundPosition="center"
          opacity={APP_BACKGROUND_OPACITY}
          zIndex={0}
          pointerEvents="none"
        />
      )}
      <Grid
        position="relative"
        zIndex={1}
        templateAreas={{ base: `"nav" "main"`, lg: `"nav nav" "aside main"` }}
        templateColumns={{ base: "1fr", lg: "250px 1fr" }}
      >
        <GridItem area="nav" position="relative" zIndex={2}>
          <NavBar
            onSearch={(searchText) => {
              rotateStoredBackgroundImage("app");
              setGameQuery({ ...gameQuery, searchText });
              navigate("/");
            }}
          />
        </GridItem>
        <Show above="lg">
          <GridItem area="aside" paddingX={5} position="relative" zIndex={2}>
            <Box
              position="sticky"
              top={4}
              padding={4}
              borderRadius="md"
              bg="blackAlpha.200"
              boxShadow="md"
            >
              <GenreList
                selectedGenre={gameQuery.genre}
                onSelectGenre={(genre) => {
                  rotateStoredBackgroundImage("app");
                  setGameQuery({ ...gameQuery, genre });
                  navigate("/");
                }}
              />
            </Box>
          </GridItem>
        </Show>
        <GridItem area="main" position="relative" zIndex={1}>
          <Outlet context={context} />
        </GridItem>
      </Grid>
    </>
  );
};

export default AppLayout;
