import { Grid, GridItem, Show } from "@chakra-ui/react";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import GenreList from "../components/GenreList";
import { GameQuery } from "../types";

export interface LayoutContext {
  gameQuery: GameQuery;
  setGameQuery: (q: GameQuery) => void;
}

const AppLayout = () => {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);
  const navigate = useNavigate();

  const context: LayoutContext = { gameQuery, setGameQuery };

  return (
    <Grid
      templateAreas={{ base: `"nav" "main"`, lg: `"nav nav" "aside main"` }}
      templateColumns={{ base: "1fr", lg: "250px 1fr" }}
    >
      <GridItem area="nav">
        <NavBar
          onSearch={(searchText) => {
            setGameQuery({ ...gameQuery, searchText });
            navigate("/");
          }}
        />
      </GridItem>
      <Show above="lg">
        <GridItem area="aside" paddingX={5}>
          <GenreList
            selectedGenre={gameQuery.genre}
            onSelectGenre={(genre) => {
              setGameQuery({ ...gameQuery, genre });
              navigate("/");
            }}
          />
        </GridItem>
      </Show>
      <GridItem area="main">
        <Outlet context={context} />
      </GridItem>
    </Grid>
  );
};

export default AppLayout;
