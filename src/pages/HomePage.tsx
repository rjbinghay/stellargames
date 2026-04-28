import { HStack } from "@chakra-ui/react";
import { useOutletContext } from "react-router-dom";
import GameHeading from "../components/GameHeading";
import PlatformSelector from "../components/PlatformSelector";
import SortSelector, { SortOrder } from "../components/SortSelector";
import GamesGrid from "../components/GamesGrid";
import { LayoutContext } from "../layouts/AppLayout";
import { Platform } from "../hooks/usePlatformsList";

const HomePage = () => {
  const { gameQuery, setGameQuery } = useOutletContext<LayoutContext>();

  const handleSelectPlatform = (platform: Platform | null) => {
    setGameQuery({ ...gameQuery, platform });
  };

  const handleSelectSortOrder = (sortOrder: SortOrder) => {
    setGameQuery({ ...gameQuery, sortOrder });
  };

  return (
    <>
      <GameHeading gameQuery={gameQuery} />
      <HStack paddingLeft={5} spacing={5} marginBottom={2}>
        <PlatformSelector
          selectedPlatform={gameQuery.platform}
          onSelectPlatform={handleSelectPlatform}
        />
        <SortSelector
          currentSortOrder={gameQuery.sortOrder}
          onSelectedSort={handleSelectSortOrder}
        />
      </HStack>
      <GamesGrid gameQuery={gameQuery} />
    </>
  );
};

export default HomePage;
