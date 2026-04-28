import { HStack } from "@chakra-ui/react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import GameHeading from "../components/GameHeading";
import PlatformSelector from "../components/PlatformSelector";
import RecentlyViewedGames from "../components/RecentlyViewedGames";
import SortSelector, { SortOrder } from "../components/SortSelector";
import { Platform } from "../hooks/usePlatformsList";
import { LayoutContext } from "../layouts/AppLayout";

const RecentlyViewedPage = () => {
  const { gameQuery } = useOutletContext<LayoutContext>();
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder | null>(null);

  return (
    <>
      <GameHeading
        gameQuery={{ ...gameQuery, platform }}
        prefix="Recently Viewed"
        suffix=""
      />
      <HStack paddingLeft={5} spacing={5} marginBottom={2}>
        <PlatformSelector
          selectedPlatform={platform}
          onSelectPlatform={setPlatform}
        />
        <SortSelector
          currentSortOrder={sortOrder}
          onSelectedSort={setSortOrder}
        />
      </HStack>
      <RecentlyViewedGames
        gameQuery={gameQuery}
        platform={platform}
        sortOrder={sortOrder}
      />
    </>
  );
};

export default RecentlyViewedPage;
