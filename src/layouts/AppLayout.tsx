import { Box, Grid, GridItem, Show } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import NavBar from "../components/NavBar";
import GenreList from "../components/GenreList";
import SecondaryNav from "../components/SecondaryNav";
import SiteFooter from "../components/SiteFooter";
import { APP_BACKGROUND_OPACITY, LAYOUT_WIDTH } from "../config/appConfig";
import useGenres from "../hooks/useGenres";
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
  const { genreSlug } = useParams();
  const { data: genres } = useGenres();
  const bgImage = useRandomGameBackground("app", location.pathname);
  const isGameDetailRoute = location.pathname.startsWith("/games/");

  const context: LayoutContext = { gameQuery, setGameQuery };
  const topRatedSort = { value: "-rating", label: "Average Rating" };
  const newReleasesSort = { value: "-released", label: "Release Date" };

  const navigateHomeWithQuery = (query: GameQuery) => {
    rotateStoredBackgroundImage("app");
    setGameQuery(query);
    navigate("/");
  };

  const selectGenre = (genre: GameQuery["genre"]) => {
    rotateStoredBackgroundImage("app");
    setGameQuery((currentQuery) => ({ ...currentQuery, genre }));
    if (genre) navigate(`/genre/${genre.slug ?? genre.id}`);
  };

  useEffect(() => {
    if (!genreSlug) {
      setGameQuery((currentQuery) =>
        currentQuery.genre ? { ...currentQuery, genre: null } : currentQuery,
      );
      return;
    }

    const selectedGenre = genres.find(
      (genre) =>
        genre.slug === genreSlug || String(genre.id) === genreSlug,
    );

    if (selectedGenre) {
      setGameQuery((currentQuery) =>
        selectedGenre.id !== currentQuery.genre?.id
          ? { ...currentQuery, genre: selectedGenre }
          : currentQuery,
      );
    }
  }, [genres, genreSlug]);

  useEffect(() => {
    const selectedParts = [
      gameQuery.platform?.name,
      gameQuery.genre?.name,
      gameQuery.searchText ? `"${gameQuery.searchText}"` : null,
    ].filter(Boolean);

    document.title = selectedParts.length
      ? `${selectedParts.join(" ")} Games`
      : "Stellar Games";
  }, [gameQuery]);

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
      <Box
        position="relative"
        zIndex={1}
        width={{ base: "100%", lg: LAYOUT_WIDTH }}
        mx="auto"
      >
        <Grid
          templateAreas={{
            base: `"nav" "main" "footer"`,
            lg: `"nav" "main" "footer"`,
          }}
          templateColumns="1fr"
        >
          <GridItem area="nav" position="relative" zIndex={2}>
            <NavBar
              secondaryNav={
                <SecondaryNav
                  onHome={() =>
                    navigateHomeWithQuery({
                      genre: null,
                      platform: null,
                      sortOrder: null,
                      searchText: null,
                    })
                  }
                  selectedGenre={gameQuery.genre}
                  onSelectGenre={selectGenre}
                  onDiscover={() =>
                    navigateHomeWithQuery({
                      genre: null,
                      platform: null,
                      sortOrder: { value: "-added", label: "Date added" },
                      searchText: null,
                    })
                  }
                  onTopRated={() =>
                    navigateHomeWithQuery({
                      genre: null,
                      platform: null,
                      sortOrder: topRatedSort,
                      searchText: null,
                    })
                  }
                  onNewReleases={() =>
                    navigateHomeWithQuery({
                      genre: null,
                      platform: null,
                      sortOrder: newReleasesSort,
                      searchText: null,
                    })
                  }
                  onSearch={(searchText) => {
                    rotateStoredBackgroundImage("app");
                    setGameQuery((currentQuery) => ({
                      ...currentQuery,
                      searchText,
                    }));
                    navigate("/");
                  }}
                />
              }
            />
          </GridItem>
          {/* <GridItem area="menu" position="relative" zIndex={2}>
            <SecondaryNav
              onHome={() =>
                navigateHomeWithQuery({
                  genre: null,
                  platform: null,
                  sortOrder: null,
                  searchText: null,
                })
              }
              onDiscover={() =>
                navigateHomeWithQuery({
                  genre: null,
                  platform: null,
                  sortOrder: { value: "-added", label: "Date added" },
                  searchText: null,
                })
              }
              onTopRated={() =>
                navigateHomeWithQuery({
                  genre: null,
                  platform: null,
                  sortOrder: topRatedSort,
                  searchText: null,
                })
              }
              onNewReleases={() =>
                navigateHomeWithQuery({
                  genre: null,
                  platform: null,
                  sortOrder: newReleasesSort,
                  searchText: null,
                })
              }
            />
          </GridItem> */}
          {/* <Show above="lg">
            <GridItem area="aside" paddingX={5} position="relative" zIndex={2}>
              <Box
                position="sticky"
                top={4}
                padding={0}
                borderRadius="md"
                bg="blackAlpha.200"
                boxShadow="md"
              >
                <GenreList
                  selectedGenre={gameQuery.genre}
                  onSelectGenre={selectGenre}
                />
              </Box>
            </GridItem>
          </Show> */}
          <GridItem area="main" position="relative" zIndex={1}>
            <Outlet context={context} />
          </GridItem>
          <GridItem area="footer" position="relative" zIndex={1}>
            <SiteFooter />
          </GridItem>
        </Grid>
      </Box>
    </>
  );
};

export default AppLayout;
