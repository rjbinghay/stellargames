import { HStack } from "@chakra-ui/react";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import GameHeading from "../components/GameHeading";
import PlatformSelector from "../components/PlatformSelector";
import SortSelector, { SortOrder } from "../components/SortSelector";
import WishlistGames from "../components/WishlistGames";
import { Platform } from "../hooks/usePlatformsList";
import { LayoutContext } from "../layouts/AppLayout";

const WishlistPage = () => {
  const { gameQuery } = useOutletContext<LayoutContext>();
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder | null>(null);

  return (
    <>
      <GameHeading
        gameQuery={{ ...gameQuery, platform }}
        prefix="Wishlist"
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
      <WishlistGames
        gameQuery={gameQuery}
        platform={platform}
        sortOrder={sortOrder}
      />
    </>
  );
};

export default WishlistPage;
