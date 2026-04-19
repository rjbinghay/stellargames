import { HStack } from "@chakra-ui/react";
import { useOutletContext } from "react-router-dom";
import GameHeading from "../components/GameHeading";
import PlatformSelector from "../components/PlatformSelector";
import SortSelector from "../components/SortSelector";
import GamesGrid from "../components/GamesGrid";
import { LayoutContext } from "../layouts/AppLayout";

const HomePage = () => {
  const { gameQuery, setGameQuery } = useOutletContext<LayoutContext>();

  return (
    <>
      <GameHeading gameQuery={gameQuery} />
      <HStack paddingLeft={5} spacing={5} marginBottom={2}>
        <PlatformSelector
          selectedPlatform={gameQuery.platform}
          onSelectPlatform={(platform) =>
            setGameQuery({ ...gameQuery, platform })
          }
        />
        <SortSelector
          currentSortOrder={gameQuery.sortOrder}
          onSelectedSort={(sortOrder) =>
            setGameQuery({ ...gameQuery, sortOrder })
          }
        />
      </HStack>
      <GamesGrid gameQuery={gameQuery} />
    </>
  );
};

export default HomePage;
